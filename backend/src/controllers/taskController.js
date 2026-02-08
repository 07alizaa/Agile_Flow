const db = require('../config/db');

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
exports.createTask = async (req, res, next) => {
  const { column_id, title, description, assigned_to } = req.body;
  const userId = req.user.id;

  try {
    if (!column_id || !title) {
      return res.status(400).json({ success: false, message: 'Column ID and title are required' });
    }

    // 1. Check if user has access to the board containing this column
    const columnCheck = await db.query(
      `SELECT c.board_id FROM columns c 
       JOIN board_members bm ON c.board_id = bm.board_id 
       WHERE c.id = $1 AND bm.user_id = $2`,
      [column_id, userId]
    );

    if (columnCheck.rows.length === 0) {
      return res.status(403).json({ success: false, message: 'Access denied to this board' });
    }

    // 2. Get next position in column
    const posResult = await db.query(
      'SELECT COALESCE(MAX(position), 0) as max_pos FROM tasks WHERE column_id = $1',
      [column_id]
    );
    const position = posResult.rows[0].max_pos + 1;

    // 3. Insert task
    const result = await db.query(
      `INSERT INTO tasks (column_id, title, description, position, assigned_to, is_completed) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [column_id, title, description || '', position, assigned_to || null, false]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all tasks for a board
// @route   GET /api/boards/:boardId/tasks
// @access  Private
exports.getBoardTasks = async (req, res, next) => {
  const { boardId } = req.params;
  const userId = req.user.id;

  try {
    // 1. Check membership
    const membership = await db.query(
      'SELECT 1 FROM board_members WHERE board_id = $1 AND user_id = $2',
      [boardId, userId]
    );

    if (membership.rows.length === 0) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    // 2. Get tasks via join with columns
    const result = await db.query(
      `SELECT t.* FROM tasks t 
       JOIN columns c ON t.column_id = c.id 
       WHERE c.board_id = $1 
       ORDER BY c.position ASC, t.position ASC`,
      [boardId]
    );

    res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update task details
// @route   PUT /api/tasks/:id
// @access  Private
exports.updateTask = async (req, res, next) => {
  const { id } = req.params;
  const { title, description, assigned_to, is_completed } = req.body;
  const userId = req.user.id;

  try {
    // 1. Check access
    const accessCheck = await db.query(
      `SELECT t.id FROM tasks t 
       JOIN columns c ON t.column_id = c.id 
       JOIN board_members bm ON c.board_id = bm.board_id 
       WHERE t.id = $1 AND bm.user_id = $2`,
      [id, userId]
    );

    if (accessCheck.rows.length === 0) {
      return res.status(403).json({ success: false, message: 'Access denied or task not found' });
    }

    // 2. Update task
    // We'll dynamically build the update query to only update provided fields
    const updates = [];
    const values = [];
    let idx = 1;

    if (title !== undefined) { updates.push(`title = $${idx++}`); values.push(title); }
    if (description !== undefined) { updates.push(`description = $${idx++}`); values.push(description); }
    if (assigned_to !== undefined) { updates.push(`assigned_to = $${idx++}`); values.push(assigned_to); }
    if (is_completed !== undefined) { updates.push(`is_completed = $${idx++}`); values.push(is_completed); }

    if (updates.length === 0) {
      return res.status(400).json({ success: false, message: 'No fields to update' });
    }

    values.push(id);
    const result = await db.query(
      `UPDATE tasks SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`,
      values
    );

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
exports.deleteTask = async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const accessCheck = await db.query(
      `SELECT t.id FROM tasks t 
       JOIN columns c ON t.column_id = c.id 
       JOIN board_members bm ON c.board_id = bm.board_id 
       WHERE t.id = $1 AND bm.user_id = $2`,
      [id, userId]
    );

    if (accessCheck.rows.length === 0) {
      return res.status(403).json({ success: false, message: 'Access denied or task not found' });
    }

    await db.query('DELETE FROM tasks WHERE id = $1', [id]);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Move task between columns or positions
// @route   PUT /api/tasks/:id/move
// @access  Private
exports.moveTask = async (req, res, next) => {
  const { id } = req.params;
  const { column_id, position } = req.body;
  const userId = req.user.id;

  try {
    if (!column_id || position === undefined) {
      return res.status(400).json({ success: false, message: 'New column_id and position are required' });
    }

    // 1. Check access to both current task and target column
    const accessCheck = await db.query(
      `SELECT t.id, c.board_id as current_board_id FROM tasks t 
       JOIN columns c ON t.column_id = c.id 
       JOIN board_members bm ON c.board_id = bm.board_id 
       WHERE t.id = $1 AND bm.user_id = $2`,
      [id, userId]
    );

    const targetColumnCheck = await db.query(
      `SELECT board_id FROM columns c 
       JOIN board_members bm ON c.board_id = bm.board_id 
       WHERE c.id = $1 AND bm.user_id = $2`,
      [column_id, userId]
    );

    if (accessCheck.rows.length === 0 || targetColumnCheck.rows.length === 0) {
      return res.status(403).json({ success: false, message: 'Access denied or resource not found' });
    }

    // Note: In a real app we might want to re-order other tasks in the column.
    // For simplicity, we just update the specific task.
    // To be more robust, we should probably update positions of other tasks too.

    const result = await db.query(
      'UPDATE tasks SET column_id = $1, position = $2 WHERE id = $3 RETURNING *',
      [column_id, position, id]
    );

    res.status(200).json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};
// @desc    Get task by ID
// @route   GET /api/tasks/:id
// @access  Private
exports.getTaskById = async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const accessCheck = await db.query(
      `SELECT t.* FROM tasks t 
       JOIN columns c ON t.column_id = c.id 
       JOIN board_members bm ON c.board_id = bm.board_id 
       WHERE t.id = $1 AND bm.user_id = $2`,
      [id, userId]
    );

    if (accessCheck.rows.length === 0) {
      return res.status(403).json({ success: false, message: 'Access denied or task not found' });
    }

    res.status(200).json({
      success: true,
      data: accessCheck.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

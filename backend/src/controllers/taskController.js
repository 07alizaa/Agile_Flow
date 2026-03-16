const db = require('../config/db');

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
exports.createTask = async (req, res, next) => {
  const { column_id, board_id, title, description, position, assigned_to, due_date, priority } = req.body;
  const created_by = req.user.id;

  try {
    // 1. Validate required fields
    const missingFields = [];
    if (!column_id) missingFields.push('column_id');
    if (!board_id) missingFields.push('board_id');
    if (!title) missingFields.push('title');
    if (position === undefined || position === null) missingFields.push('position');

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`,
      });
    }

    // 2. Check board access
    const membership = await db.query(
      'SELECT 1 FROM board_members WHERE board_id = $1 AND user_id = $2',
      [board_id, created_by]
    );

    if (membership.rows.length === 0) {
      return res.status(403).json({
        success: false,
        message: 'Access denied to this board',
      });
    }

    // ── Task-per-column limit ────────────────────────────────────────────────
    // Count tasks already in the target column. Cap is 10.
    // This prevents columns from becoming unmanageably large and keeps
    // the board readable. The check uses a simple COUNT scoped to column_id.
    const TASK_LIMIT = 10;
    const taskCountResult = await db.query(
      'SELECT COUNT(*) FROM tasks WHERE column_id = $1',
      [column_id]
    );
    const taskCount = parseInt(taskCountResult.rows[0].count, 10);

    if (taskCount >= TASK_LIMIT) {
      return res.status(403).json({
        success: false,
        message: `Column task limit exceeded (max ${TASK_LIMIT}). Move or delete a task before adding a new one.`
      });
    }
    // ────────────────────────────────────────────────────────────────────────

    // 3. Insert task
    const query = `
      INSERT INTO tasks (
        column_id, 
        board_id, 
        title, 
        description, 
        position, 
        assigned_to, 
        created_by, 
        due_date, 
        priority,
        is_completed
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *
    `;

    const values = [
      parseInt(column_id, 10),
      parseInt(board_id, 10),
      title,
      description || '',
      parseInt(position, 10),
      assigned_to || null,
      created_by,
      due_date || null,
      priority || 'medium',
      false
    ];

    const result = await db.query(query, values);

    // 4. Return created task
    res.status(201).json({
      success: true,
      data: result.rows[0],
    });

  } catch (error) {
    console.error('Error in createTask:', error);
    
    // Handle Postgres specific errors
    if (error.code === '23503') {
      return res.status(400).json({
        success: false,
        message: 'Reference error: Invalid column_id, board_id, or assigned_to user',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error while creating task',
      error: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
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
  const { title, description, assigned_to, is_completed, column_id, priority, position } = req.body;
  const userId = req.user.id;

  try {
    // 1. Check access
    const accessCheck = await db.query(
      `SELECT t.id, t.column_id, t.position FROM tasks t 
       JOIN columns c ON t.column_id = c.id 
       JOIN board_members bm ON c.board_id = bm.board_id 
       WHERE t.id = $1 AND bm.user_id = $2`,
      [id, userId]
    );

    if (accessCheck.rows.length === 0) {
      return res.status(403).json({ success: false, message: 'Access denied or task not found' });
    }

    const currentTask = accessCheck.rows[0];

    // 2. Update task
    const updates = [];
    const values = [];
    let idx = 1;

    if (title !== undefined) { updates.push(`title = $${idx++}`); values.push(title); }
    if (description !== undefined) { updates.push(`description = $${idx++}`); values.push(description); }
    if (assigned_to !== undefined) { updates.push(`assigned_to = $${idx++}`); values.push(assigned_to); }
    if (is_completed !== undefined) { updates.push(`is_completed = $${idx++}`); values.push(is_completed); }
    if (column_id !== undefined) { updates.push(`column_id = $${idx++}`); values.push(parseInt(column_id, 10)); }
    if (priority !== undefined) { updates.push(`priority = $${idx++}`); values.push(priority); }
    if (position !== undefined) { updates.push(`position = $${idx++}`); values.push(parseInt(position, 10)); }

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
    console.error('Error in updateTask:', error);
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

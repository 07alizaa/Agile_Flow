const db = require('../config/db');

// @desc    Create a new board
// @route   POST /api/boards
// @access  Private
exports.createBoard = async (req, res, next) => {
  const { name, title } = req.body;
  const boardName = name || title;
  const userId = req.user.id;

  try {
    if (!boardName) {
      return res.status(400).json({ success: false, message: 'Board name/title is required' });
    }

    // ── Board creation limit ─────────────────────────────────────────────────
    // Count boards this user OWNS (not just belongs to). The cap is 5.
    // Using owner_id so that boards shared with the user don't count toward
    // their personal limit.
    const BOARD_LIMIT = 5;
    const boardCountResult = await db.query(
      'SELECT COUNT(*) FROM boards WHERE owner_id = $1',
      [userId]
    );
    const boardCount = parseInt(boardCountResult.rows[0].count, 10);

    if (boardCount >= BOARD_LIMIT) {
      return res.status(403).json({
        success: false,
        message: `Board limit reached (max ${BOARD_LIMIT}). Delete an existing board before creating a new one.`
      });
    }
    // ────────────────────────────────────────────────────────────────────────

    const client = await db.pool.connect();
    try {
      await client.query('BEGIN');

      const { description } = req.body;
      // 1. Create board
      const boardResult = await client.query(
        'INSERT INTO boards (name, description, owner_id) VALUES ($1, $2, $3) RETURNING *',
        [boardName, description || '', userId]
      );
      const newBoard = boardResult.rows[0];

      // 2. Add creator to board_members
      await client.query(
        'INSERT INTO board_members (board_id, user_id) VALUES ($1, $2)',
        [newBoard.id, userId]
      );

      // 3. Add default columns
      const defaultColumns = [
        { name: 'To Do', description: 'Tasks that are ready to be started' },
        { name: 'In Progress', description: 'Tasks currently being worked on' },
        { name: 'Completed', description: 'Tasks that have been finished' }
      ];
      for (let i = 0; i < defaultColumns.length; i++) {
        await client.query(
          'INSERT INTO columns (board_id, name, position, description) VALUES ($1, $2, $3, $4)',
          [newBoard.id, defaultColumns[i].name, i + 1, defaultColumns[i].description]
        );
      }


      await client.query('COMMIT');

      res.status(201).json({
        success: true,
        data: newBoard,
      });
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get all boards the user belongs to
// @route   GET /api/boards
// @access  Private
exports.getBoards = async (req, res, next) => {
  const userId = req.user.id;

  try {
    const result = await db.query(
      `SELECT b.* FROM boards b 
       JOIN board_members bm ON b.id = bm.board_id 
       WHERE bm.user_id = $1`,
      [userId]
    );

    res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get board by ID with columns and tasks
// @route   GET /api/boards/:id
// @access  Private
exports.getBoardById = async (req, res, next) => {
  const boardId = req.params.id;
  const userId = req.user.id;

  try {
    // 1. Check access
    const membership = await db.query(
      'SELECT 1 FROM board_members WHERE board_id = $1 AND user_id = $2',
      [boardId, userId]
    );

    if (membership.rows.length === 0) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    // 2. Get board details
    const boardResult = await db.query('SELECT * FROM boards WHERE id = $1', [boardId]);
    const board = boardResult.rows[0];

    // 3. Get columns with tasks
    const columnsResult = await db.query(
      'SELECT * FROM columns WHERE board_id = $1 ORDER BY position ASC',
      [boardId]
    );
    const columns = columnsResult.rows;

    // Get all tasks for this board and map them to columns
    const tasksResult = await db.query(
      `SELECT t.*, 
        COALESCE(
          (SELECT json_agg(tr.*) FROM task_resources tr WHERE tr.task_id = t.id), 
          '[]'::json
        ) as resources
       FROM tasks t 
       JOIN columns c ON t.column_id = c.id 
       WHERE c.board_id = $1 
       ORDER BY t.position ASC`,
      [boardId]
    );
    const tasks = tasksResult.rows;

    const columnsWithTasks = columns.map(col => ({
      ...col,
      tasks: tasks.filter(task => task.column_id === col.id)
    }));

    res.status(200).json({
      success: true,
      data: {
        board,
        columns: columnsWithTasks
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a board
// @route   PUT /api/boards/:id
// @access  Private (Owner only)
exports.updateBoard = async (req, res, next) => {
    const boardId = req.params.id;
    const { name, title, description } = req.body;
    const boardName = name || title;
    const userId = req.user.id;
  
    try {
      const boardResult = await db.query('SELECT owner_id FROM boards WHERE id = $1', [boardId]);
      if (boardResult.rows.length === 0) return res.status(404).json({ success: false, message: 'Board not found' });
      if (boardResult.rows[0].owner_id !== userId) return res.status(403).json({ success: false, message: 'Not authorized' });
  
      const updates = [];
      const values = [];
      let idx = 1;

      if (boardName !== undefined) { updates.push(`name = $${idx++}`); values.push(boardName); }
      if (description !== undefined) { updates.push(`description = $${idx++}`); values.push(description); }

      if (updates.length > 0) {
        values.push(boardId);
        const result = await db.query(
          `UPDATE boards SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`,
          values
        );
        return res.status(200).json({ success: true, data: result.rows[0] });
      }
  
      res.status(400).json({ success: false, message: 'No fields to update' });
    } catch (error) {
      next(error);
    }
};

// @desc    Delete a board
// @route   DELETE /api/boards/:id
// @access  Private (Owner only)
exports.deleteBoard = async (req, res, next) => {
  const boardId = req.params.id;
  const userId = req.user.id;

  try {
    const boardResult = await db.query('SELECT owner_id FROM boards WHERE id = $1', [boardId]);
    if (boardResult.rows.length === 0) return res.status(404).json({ success: false, message: 'Board not found' });
    if (boardResult.rows[0].owner_id !== userId) return res.status(403).json({ success: false, message: 'Not authorized' });

    await db.query('DELETE FROM boards WHERE id = $1', [boardId]);

    res.status(200).json({ success: true, message: 'Board deleted successfully' });
  } catch (error) {
    next(error);
  }
};

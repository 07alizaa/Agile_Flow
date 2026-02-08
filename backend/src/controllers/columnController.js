const db = require('../config/db');

// @desc    Update a column
// @route   PUT /api/columns/:id
// @access  Private
exports.updateColumn = async (req, res, next) => {
  const { id } = req.params;
  const { name, title, position, description } = req.body;
  const columnName = name || title;
  const userId = req.user.id;


  try {
    // 1. Check access
    const check = await db.query(
      `SELECT c.id FROM columns c 
       JOIN board_members bm ON c.board_id = bm.board_id 
       WHERE c.id = $1 AND bm.user_id = $2`,
      [id, userId]
    );

    if (check.rows.length === 0) return res.status(403).json({ success: false, message: 'Access denied' });

    // 2. Update
    const updates = [];
    const values = [];
    let idx = 1;

    if (columnName !== undefined) { updates.push(`name = $${idx++}`); values.push(columnName); }
    if (position !== undefined) { updates.push(`position = $${idx++}`); values.push(parseInt(position, 10)); }
    if (description !== undefined) { updates.push(`description = $${idx++}`); values.push(description); }


    if (updates.length > 0) {
      values.push(id);
      const result = await db.query(
        `UPDATE columns SET ${updates.join(', ')} WHERE id = $${idx} RETURNING *`,
        values
      );
      return res.status(200).json({ success: true, data: result.rows[0] });
    }

    res.status(400).json({ success: false, message: 'No fields provided' });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a column
// @route   DELETE /api/columns/:id
// @access  Private
exports.deleteColumn = async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const check = await db.query(
      `SELECT c.id FROM columns c 
       JOIN board_members bm ON c.board_id = bm.board_id 
       WHERE c.id = $1 AND bm.user_id = $2`,
      [id, userId]
    );

    if (check.rows.length === 0) return res.status(403).json({ success: false, message: 'Access denied' });

    await db.query('DELETE FROM columns WHERE id = $1', [id]);
    res.status(200).json({ success: true, message: 'Column deleted' });
  } catch (error) {
    next(error);
  }
};

// ... keep existing createColumn and getColumns but exported separately
exports.createColumn = async (req, res, next) => {
    const { boardId } = req.params;
    const { name, title, position, description } = req.body;
    const columnName = name || title;

    const userId = req.user.id;
  
    try {
      const membership = await db.query('SELECT 1 FROM board_members WHERE board_id = $1 AND user_id = $2', [boardId, userId]);
      if (membership.rows.length === 0) return res.status(403).json({ success: false, message: 'Access denied' });
  
      let finalPosition = position;
      if (position === undefined) {
        const maxPosResult = await db.query('SELECT COALESCE(MAX(position), 0) as max_pos FROM columns WHERE board_id = $1', [boardId]);
        finalPosition = maxPosResult.rows[0].max_pos + 1;
      }
  
      const result = await db.query(
        'INSERT INTO columns (board_id, name, position, description) VALUES ($1, $2, $3, $4) RETURNING *',
        [boardId, columnName, finalPosition, description || '']
      );

  
      res.status(201).json({ success: true, data: result.rows[0] });
    } catch (error) {
      next(error);
    }
};

exports.getColumns = async (req, res, next) => {
    const { boardId } = req.params;
    const userId = req.user.id;
    try {
      const membership = await db.query('SELECT 1 FROM board_members WHERE board_id = $1 AND user_id = $2', [boardId, userId]);
      if (membership.rows.length === 0) return res.status(403).json({ success: false, message: 'Access denied' });
      const result = await db.query('SELECT * FROM columns WHERE board_id = $1 ORDER BY position ASC', [boardId]);
      res.status(200).json({ success: true, data: result.rows });
    } catch (error) {
      next(error);
    }
};

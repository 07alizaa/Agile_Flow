const db = require('../config/db');

// @desc    Add a resource to a task
// @route   POST /api/tasks/:taskId/resources
// @access  Private
exports.addTaskResource = async (req, res, next) => {
  const { taskId } = req.params;
  const { title, url, resource_type } = req.body;
  const userId = req.user.id;

  try {
    // 1. Validation
    if (!title || !url || !resource_type) {
      return res.status(400).json({
        success: false,
        message: 'Title, URL, and resource type are required'
      });
    }

    const validTypes = ['link', 'youtube', 'article', 'note'];
    if (!validTypes.includes(resource_type)) {
      return res.status(400).json({
        success: false,
        message: `Invalid resource type. Must be one of: ${validTypes.join(', ')}`
      });
    }

    // 2. Check access to the task
    const taskAccess = await db.query(
      `SELECT t.id FROM tasks t
       JOIN columns c ON t.column_id = c.id
       JOIN board_members bm ON c.board_id = bm.board_id
       WHERE t.id = $1 AND bm.user_id = $2`,
      [taskId, userId]
    );

    if (taskAccess.rows.length === 0) {
      return res.status(403).json({
        success: false,
        message: 'Access denied to this task'
      });
    }

    // 3. Create resource
    const result = await db.query(
      `INSERT INTO task_resources (task_id, title, url, resource_type)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [taskId, title, url, resource_type]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all resources for a task
// @route   GET /api/tasks/:taskId/resources
// @access  Private
exports.getTaskResources = async (req, res, next) => {
  const { taskId } = req.params;
  const userId = req.user.id;

  try {
    // 1. Check access to the task
    const taskAccess = await db.query(
      `SELECT t.id FROM tasks t
       JOIN columns c ON t.column_id = c.id
       JOIN board_members bm ON c.board_id = bm.board_id
       WHERE t.id = $1 AND bm.user_id = $2`,
      [taskId, userId]
    );

    if (taskAccess.rows.length === 0) {
      return res.status(403).json({
        success: false,
        message: 'Access denied to this task'
      });
    }

    // 2. Get resources
    const result = await db.query(
      'SELECT * FROM task_resources WHERE task_id = $1 ORDER BY added_at DESC',
      [taskId]
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a resource
// @route   DELETE /api/resources/:id
// @access  Private
exports.deleteResource = async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    // 1. Check ownership/access via task
    const resourceAccess = await db.query(
      `SELECT tr.id FROM task_resources tr
       JOIN tasks t ON tr.task_id = t.id
       JOIN columns c ON t.column_id = c.id
       JOIN board_members bm ON c.board_id = bm.board_id
       WHERE tr.id = $1 AND bm.user_id = $2`,
      [id, userId]
    );

    if (resourceAccess.rows.length === 0) {
      return res.status(403).json({
        success: false,
        message: 'Access denied or resource not found'
      });
    }

    // 2. Delete resource
    await db.query('DELETE FROM task_resources WHERE id = $1', [id]);

    res.status(200).json({
      success: true,
      message: 'Resource deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

const express = require('express');
const router = express.Router();
const { createBoard, getBoards, getBoardById, updateBoard, deleteBoard } = require('../controllers/boardController');
const { protect } = require('../middleware/authMiddleware');
const columnRoutes = require('./columnRoutes');
const { getBoardTasks } = require('../controllers/taskController');

router.use(protect);

// Nested routes
router.use('/:boardId/columns', columnRoutes);
router.get('/:boardId/tasks', getBoardTasks);

router.route('/')
  .post(createBoard)
  .get(getBoards);

router.route('/:id')
  .get(getBoardById)
  .put(updateBoard)
  .delete(deleteBoard);

module.exports = router;

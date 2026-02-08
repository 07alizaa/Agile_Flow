const express = require('express');
const router = express.Router();
const { createTask, getBoardTasks, getTaskById, updateTask, deleteTask, moveTask } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', createTask);
router.get('/board/:boardId', getBoardTasks);

router.route('/:id')
  .get(getTaskById)
  .put(updateTask)
  .delete(deleteTask);

router.put('/:id/move', moveTask);

module.exports = router;

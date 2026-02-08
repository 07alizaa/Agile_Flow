const express = require('express');
const router = express.Router({ mergeParams: true });
const { createColumn, getColumns, updateColumn, deleteColumn } = require('../controllers/columnController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
  .post(createColumn)
  .get(getColumns);

router.route('/:id')
  .put(updateColumn)
  .delete(deleteColumn);

module.exports = router;

const express = require('express');
const router = express.Router();
const { deleteResource } = require('../controllers/resourceController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.delete('/:id', deleteResource);

module.exports = router;

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

router.route('/')
  .get(protect, getTasks)
  .post(
    protect,
    [
      body('title', 'Title is required').not().isEmpty(),
      body('title', 'Title cannot be more than 100 characters').isLength({ max: 100 }),
      body('description', 'Description cannot be more than 500 characters').optional().isLength({ max: 500 }),
    ],
    validate,
    createTask
  );

router.route('/:id')
  .get(protect, getTaskById)
  .put(protect, updateTask)
  .delete(protect, deleteTask);

module.exports = router;

const express = require('express');
const controller = require('../controllers/taskController');
const validateObjectId = require('../middleware/validateObjectId');
const { validateCreate, validateUpdate } = require('../middleware/validateTask');

const router = express.Router();

router.route('/').get(controller.getTasks).post(validateCreate, controller.createTask);
router
  .route('/:id')
  .get(validateObjectId, controller.getTaskById)
  .put(validateObjectId, validateUpdate, controller.updateTask)
  .delete(validateObjectId, controller.deleteTask);

module.exports = router;

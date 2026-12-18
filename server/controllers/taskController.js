const Task = require('../models/Task');
const { ApiError } = require('../middleware/errorHandler');

// Wraps async handlers so rejected promises reach the error middleware.
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/tasks?search=&status=&priority=
const getTasks = asyncHandler(async (req, res) => {
  const { search, status, priority } = req.query;
  const filter = {};
  if (typeof search === 'string' && search.trim()) {
    filter.title = { $regex: escapeRegex(search.trim()), $options: 'i' };
  }
  if (typeof status === 'string' && status) filter.status = status;
  if (typeof priority === 'string' && priority) filter.priority = priority;

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, count: tasks.length, data: tasks });
});

// GET /api/tasks/:id
const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) throw new ApiError(404, 'Task not found');
  res.json({ success: true, data: task });
});

// POST /api/tasks
const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(req.taskData);
  res.status(201).json({ success: true, data: task });
});

// PUT /api/tasks/:id
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.taskData, {
    new: true,
    runValidators: true,
  });
  if (!task) throw new ApiError(404, 'Task not found');
  res.json({ success: true, data: task });
});

// DELETE /api/tasks/:id
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) throw new ApiError(404, 'Task not found');
  res.json({ success: true, message: 'Task deleted' });
});

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };

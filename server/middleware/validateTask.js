const { ApiError } = require('./errorHandler');
const { PRIORITIES, STATUSES } = require('../models/Task');

const ALLOWED_FIELDS = ['title', 'description', 'priority', 'status', 'dueDate'];

// Validates the body and keeps only known fields (blocks unexpected data).
// For POST a title is required; for PUT every field is optional.
const validateTask = (isCreate) => (req, res, next) => {
  const body = req.body || {};
  const data = {};
  ALLOWED_FIELDS.forEach((f) => {
    if (body[f] !== undefined) data[f] = body[f];
  });

  const errors = [];
  if (isCreate && (typeof data.title !== 'string' || !data.title.trim())) {
    errors.push('Title is required');
  }
  if (data.title !== undefined && typeof data.title !== 'string') errors.push('Title must be text');
  if (data.description !== undefined && typeof data.description !== 'string') {
    errors.push('Description must be text');
  }
  if (data.priority !== undefined && !PRIORITIES.includes(data.priority)) {
    errors.push(`Priority must be one of: ${PRIORITIES.join(', ')}`);
  }
  if (data.status !== undefined && !STATUSES.includes(data.status)) {
    errors.push(`Status must be one of: ${STATUSES.join(', ')}`);
  }
  if (data.dueDate === '') data.dueDate = null;
  if (data.dueDate && Number.isNaN(Date.parse(data.dueDate))) errors.push('Due date is not a valid date');
  if (!isCreate && Object.keys(data).length === 0) errors.push('Provide at least one field to update');

  if (errors.length) return next(new ApiError(400, errors.join(', ')));
  req.taskData = data;
  next();
};

module.exports = { validateCreate: validateTask(true), validateUpdate: validateTask(false) };

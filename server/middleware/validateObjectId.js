const mongoose = require('mongoose');
const { ApiError } = require('./errorHandler');

const validateObjectId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return next(new ApiError(400, 'Invalid task ID'));
  }
  next();
};

module.exports = validateObjectId;

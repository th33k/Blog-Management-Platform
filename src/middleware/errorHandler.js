const config = require('../config/env');

/**
 * Global error handling middleware
 */
function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  const response = {
    success: false,
    message,
  };

  if (err.details) {
    response.details = err.details;
  }

  // Log error in development
  if (config.nodeEnv === 'development') {
    console.error('Error:', {
      statusCode,
      message,
      stack: err.stack,
    });
  }

  // Don't expose internal error details in production
  if (statusCode === 500 && config.nodeEnv === 'production') {
    response.message = 'Internal server error';
  }

  res.status(statusCode).json(response);
}

module.exports = errorHandler;

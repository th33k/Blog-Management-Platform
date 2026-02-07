const ApiError = require('../utils/ApiError');

/**
 * Request validation middleware using Joi schemas
 * @param {object} schema - Joi validation schema with optional body, query, params keys
 */
function validate(schema) {
  return (req, res, next) => {
    const errors = [];

    for (const key of ['body', 'query', 'params']) {
      if (schema[key]) {
        const { error, value } = schema[key].validate(req[key], {
          abortEarly: false,
          stripUnknown: true,
        });

        if (error) {
          const details = error.details.map((d) => d.message);
          errors.push(...details);
        } else {
          req[key] = value;
        }
      }
    }

    if (errors.length > 0) {
      return next(ApiError.badRequest('Validation failed', errors));
    }

    next();
  };
}

module.exports = validate;

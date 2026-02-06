const Joi = require('joi');

const authValidation = {
  register: {
    body: Joi.object({
      name: Joi.string().trim().min(2).max(100).required(),
      email: Joi.string().email().lowercase().trim().required(),
      password: Joi.string().min(6).max(128).required(),
    }),
  },

  login: {
    body: Joi.object({
      email: Joi.string().email().lowercase().trim().required(),
      password: Joi.string().required(),
    }),
  },
};

const userValidation = {
  getById: {
    params: Joi.object({
      id: Joi.number().integer().positive().required(),
    }),
  },
};

const blogValidation = {
  create: {
    body: Joi.object({
      title: Joi.string().trim().min(3).max(255).required(),
      content: Joi.string().trim().min(10).required(),
    }),
  },

  update: {
    params: Joi.object({
      id: Joi.number().integer().positive().required(),
    }),
    body: Joi.object({
      title: Joi.string().trim().min(3).max(255),
      content: Joi.string().trim().min(10),
    }).min(1),
  },

  getById: {
    params: Joi.object({
      id: Joi.number().integer().positive().required(),
    }),
  },

  getAll: {
    query: Joi.object({
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).max(100).default(10),
      sortBy: Joi.string().valid('created_at', 'title', 'updated_at').default('created_at'),
      order: Joi.string().valid('asc', 'desc').default('desc'),
    }),
  },

  delete: {
    params: Joi.object({
      id: Joi.number().integer().positive().required(),
    }),
  },
};

module.exports = { authValidation, userValidation, blogValidation };

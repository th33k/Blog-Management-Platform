const { Router } = require('express');
const blogController = require('../controllers/blog.controller');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const validate = require('../middleware/validate');
const { blogValidation } = require('../validations');

const router = Router();

// Public routes
router.get('/', validate(blogValidation.getAll), blogController.getAllBlogs);
router.get('/:id', validate(blogValidation.getById), blogController.getBlogById);

// Protected routes
router.post('/', authenticate, validate(blogValidation.create), blogController.createBlog);
router.put('/:id', authenticate, validate(blogValidation.update), blogController.updateBlog);
router.delete('/:id', authenticate, authorize('admin'), validate(blogValidation.delete), blogController.deleteBlog);

module.exports = router;

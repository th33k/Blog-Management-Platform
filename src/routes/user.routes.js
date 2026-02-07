const { Router } = require('express');
const userController = require('../controllers/user.controller');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const validate = require('../middleware/validate');
const { userValidation } = require('../validations');

const router = Router();

// All user routes require authentication
router.use(authenticate);

router.get('/', authorize('admin'), userController.getAllUsers);
router.get('/:id', validate(userValidation.getById), userController.getUserById);

module.exports = router;

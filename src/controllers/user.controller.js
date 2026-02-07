const userService = require('../services/user.service');
const { success } = require('../utils/response');

class UserController {
  async getAllUsers(req, res, next) {
    try {
      const users = await userService.getAllUsers();
      return success(res, users);
    } catch (error) {
      next(error);
    }
  }

  async getUserById(req, res, next) {
    try {
      const user = await userService.getUserById(parseInt(req.params.id, 10));
      return success(res, user);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UserController();

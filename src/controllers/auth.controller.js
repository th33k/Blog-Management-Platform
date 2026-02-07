const authService = require('../services/auth.service');
const { created, success } = require('../utils/response');

class AuthController {
  async register(req, res, next) {
    try {
      const result = await authService.register(req.body);
      return created(res, result);
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);
      return success(res, result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();

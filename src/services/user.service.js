const userRepository = require('../repositories/user.repository');
const ApiError = require('../utils/ApiError');

class UserService {
  /**
   * Get all users (admin only)
   */
  async getAllUsers() {
    return userRepository.findAll();
  }

  /**
   * Get user by ID
   */
  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw ApiError.notFound('User not found');
    }
    return user;
  }
}

module.exports = new UserService();

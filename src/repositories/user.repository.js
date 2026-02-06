const { pool } = require('../config/database');

class UserRepository {
  /**
   * Create a new user
   */
  async create({ name, email, password, role = 'user' }) {
    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, password, role]
    );
    return { id: result.insertId, name, email, role };
  }

  /**
   * Find user by email
   */
  async findByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT id, name, email, password, role, created_at, updated_at FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }

  /**
   * Find user by ID
   */
  async findById(id) {
    const [rows] = await pool.execute(
      'SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }

  /**
   * Get all users
   */
  async findAll() {
    const [rows] = await pool.execute(
      'SELECT id, name, email, role, created_at, updated_at FROM users ORDER BY created_at DESC'
    );
    return rows;
  }
}

module.exports = new UserRepository();

const { pool } = require('../config/database');

class BlogRepository {
  /**
   * Create a new blog post
   */
  async create({ title, content, summary, authorId }) {
    const [result] = await pool.execute(
      'INSERT INTO blogs (title, content, summary, author_id) VALUES (?, ?, ?, ?)',
      [title, content, summary, authorId]
    );
    return this.findById(result.insertId);
  }

  /**
   * Find blog by ID with author info
   */
  async findById(id) {
    const [rows] = await pool.execute(
      `SELECT b.id, b.title, b.content, b.summary, b.author_id,
              b.created_at, b.updated_at,
              u.name AS author_name, u.email AS author_email
       FROM blogs b
       JOIN users u ON b.author_id = u.id
       WHERE b.id = ?`,
      [id]
    );
    return rows[0] || null;
  }

  /**
   * Get paginated blogs
   */
  async findAll({ page = 1, limit = 10, sortBy = 'created_at', order = 'desc' }) {
    const offset = (page - 1) * limit;

    const allowedSortColumns = ['created_at', 'title', 'updated_at'];
    const sortColumn = allowedSortColumns.includes(sortBy) ? sortBy : 'created_at';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const [rows] = await pool.execute(
      `SELECT b.id, b.title, b.summary, b.author_id,
              b.created_at, b.updated_at,
              u.name AS author_name
       FROM blogs b
       JOIN users u ON b.author_id = u.id
       ORDER BY b.${sortColumn} ${sortOrder}
       LIMIT ? OFFSET ?`,
      [String(limit), String(offset)]
    );

    const [countResult] = await pool.execute('SELECT COUNT(*) AS total FROM blogs');
    const total = countResult[0].total;

    return {
      blogs: rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Update a blog post
   */
  async update(id, { title, content, summary }) {
    const fields = [];
    const values = [];

    if (title !== undefined) {
      fields.push('title = ?');
      values.push(title);
    }
    if (content !== undefined) {
      fields.push('content = ?');
      values.push(content);
    }
    if (summary !== undefined) {
      fields.push('summary = ?');
      values.push(summary);
    }

    if (fields.length === 0) return this.findById(id);

    values.push(id);
    await pool.execute(
      `UPDATE blogs SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return this.findById(id);
  }

  /**
   * Delete a blog post
   */
  async delete(id) {
    const [result] = await pool.execute('DELETE FROM blogs WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = new BlogRepository();

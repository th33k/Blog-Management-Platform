const blogRepository = require('../repositories/blog.repository');
const { generateSummary } = require('./summary.service');
const ApiError = require('../utils/ApiError');

class BlogService {
  /**
   * Create a new blog post with auto-generated summary
   */
  async createBlog({ title, content, authorId }) {
    const summary = generateSummary(content);

    return blogRepository.create({
      title,
      content,
      summary,
      authorId,
    });
  }

  /**
   * Get all blogs with pagination
   */
  async getAllBlogs(queryParams) {
    return blogRepository.findAll(queryParams);
  }

  /**
   * Get a single blog by ID
   */
  async getBlogById(id) {
    const blog = await blogRepository.findById(id);
    if (!blog) {
      throw ApiError.notFound('Blog post not found');
    }
    return blog;
  }

  /**
   * Update a blog post (owner or admin only)
   */
  async updateBlog(id, updateData, requestingUser) {
    const blog = await blogRepository.findById(id);
    if (!blog) {
      throw ApiError.notFound('Blog post not found');
    }

    // Check permission: must be owner or admin
    if (blog.author_id !== requestingUser.id && requestingUser.role !== 'admin') {
      throw ApiError.forbidden('You can only update your own blog posts');
    }

    // Regenerate summary if content changes
    if (updateData.content) {
      updateData.summary = generateSummary(updateData.content);
    }

    return blogRepository.update(id, updateData);
  }

  /**
   * Delete a blog post (admin only)
   */
  async deleteBlog(id) {
    const blog = await blogRepository.findById(id);
    if (!blog) {
      throw ApiError.notFound('Blog post not found');
    }

    await blogRepository.delete(id);
    return true;
  }
}

module.exports = new BlogService();

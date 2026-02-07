const blogService = require('../services/blog.service');
const { success, created, paginated, noContent } = require('../utils/response');

class BlogController {
  async createBlog(req, res, next) {
    try {
      const blog = await blogService.createBlog({
        title: req.body.title,
        content: req.body.content,
        authorId: req.user.id,
      });
      return created(res, blog);
    } catch (error) {
      next(error);
    }
  }

  async getAllBlogs(req, res, next) {
    try {
      const { blogs, pagination } = await blogService.getAllBlogs(req.query);
      return paginated(res, blogs, pagination);
    } catch (error) {
      next(error);
    }
  }

  async getBlogById(req, res, next) {
    try {
      const blog = await blogService.getBlogById(parseInt(req.params.id, 10));
      return success(res, blog);
    } catch (error) {
      next(error);
    }
  }

  async updateBlog(req, res, next) {
    try {
      const blog = await blogService.updateBlog(
        parseInt(req.params.id, 10),
        req.body,
        req.user
      );
      return success(res, blog);
    } catch (error) {
      next(error);
    }
  }

  async deleteBlog(req, res, next) {
    try {
      await blogService.deleteBlog(parseInt(req.params.id, 10));
      return noContent(res);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new BlogController();

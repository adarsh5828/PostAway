import postModel from "./post.model.js";
export default class postController {
  getAllPosts(req, res, next) {
    try {
      const posts = postModel.getAll();
      return res.status(200).json({ success: true, message: posts });
    } catch (err) {
      next(err);
    }
  }

  getUserPosts(req, res, next) {
    try {
      const id = req.userId;
      console.log(id);
      const posts = postModel.getUserPosts(id);
      return res.status(200).json({ success: "true", message: posts });
    } catch (err) {
      next(err);
    }
  }

  getPostById(req, res, next) {
    try {
      const id = Number(req.params.id);
      console.log(id);
      const post = postModel.getPost(id);
      return res.status(200).json({ success: true, message: post });
    } catch (err) {
      next(err);
    }
  }

  createPost(req, res, next) {
    try {
      const { userId, caption } = req.body;
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Image file is required",
        });
      }
      const imageName = req.file.filename;
      const imageUrl = `/images/${imageName}`;
      const post = postModel.create(userId, caption, imageUrl);
      return res
        .status(201)
        .json({ success: true, message: "post is Created", Post: post });
    } catch (err) {
      next(err);
    }
  }

  deletePost(req, res, next) {
    try {
      const id = Number(req.params.id);
      const deletedPost = postModel.delete(id);
      return res.status(200).json({
        success: true,
        message: "post is deleted",
        deletedPost: deletedPost,
      });
    } catch (err) {
      next(err);
    }
  }

  updatePost(req, res, next) {
    try {
      const id = Number(req.params.id);
      const updatedPost = postModel.update(id, req.body);
      return res.status(200).json({
        success: true,
        message: "post is updated",
        updatedPost: updatedPost,
      });
    } catch (err) {
      next(err);
    }
  }
}

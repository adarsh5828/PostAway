import commentModel from "./comments.model.js";

export default class commentsController {
  createComment(req, res, next) {
    try {
     const { id } = req.params;
      const userId = req.userId;
      const { content } = req.body;
      const comment = commentModel.create(userId, id, content);
      return res
        .status(201)
        .json({ success: true, message: "Comment Added Successfully",comment:comment });
    } catch (err) {
      next(err);
    }
  }

  updateComment(req, res, next) {
    try {
      const { id } = req.params;

      commentModel.update(id, req.body);
      return res
        .status(201)
        .json({ success: true, message: "Updated Comment Successfully!!" });
    } catch (err) {
      next(err);
    }
  }
  deleteComment(req, res, next) {
    try {
      const { id } = req.params;

      commentModel.delete(id);
      return res
        .status(200)
        .json({ success: true, message: "Comment Deleted Succesfully!" });
    } catch (err) {
      next(err);
    }
  }
  retrieveAll(req, res, next) {
    try {
      const { id } = req.params;
      console.log(id);
      const comments = commentModel.getPostComments(id);
      return res.status(200).json({ success: true, message: comments });
    } catch (err) {
      next(err);
    }
  }
}

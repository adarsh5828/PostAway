import likeModel from "./likes.model.js";

export default class likesController {
  getPostLikes(req, res, next) {
    try {
      const id = req.params.postId;
      const count = likeModel.getPostLikes(id);
      return res.status(200).json({ success: true, likes: count });
    } catch (err) {
      next(err);
    }
  }

  toggleLikes(req, res) {
    try{
    const id = req.params.id;
    const userId = req.userId;
    const likeMessage = likeModel.toggle(id, userId);
    return res.status(400).json({ success: true, message: likeMessage });
  }catch (err) {
      next(err);
    }
  }
}

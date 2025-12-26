import ApplicationErrorHandler from "../middlewares/ApplicationErrorHandler.js";

export default class commentModel {
  constructor(id, userId, postId, content) {
    this.id = id;
    this.userId = userId;
    this.postId = postId;
    this.content = content;
  }

  static create(id, userId, content) {
    const comment = new commentModel(
      comments.length + 1,
      userId,
      id,
      content
    );
    comments.push(comment);
    return comment;
  }

  static getPostComments(postId) {
    const postComments = comments.filter((comment) => comment.postId == postId);

    console.log(postComments);

    if (postComments.length == 0) {
      throw new ApplicationErrorHandler(404, "No comments found for this postId");
    } else {
      return postComments;
    }
  }

  static update(id, updatedData) {
    const commentIndex = comments.findIndex((comment) => comment.id == id);

    if (commentIndex == -1) {
      throw new ApplicationErrorHandler(404, "Comment not found");
    } else {
      comments[commentIndex] = {
        ...comments[commentIndex],
        ...updatedData,
      };
      return comments[commentIndex];
    }
  }

  static delete(id) {
    const commentIndex = comments.findIndex((comment) => comment.id == id);

    if (commentIndex == -1) {
      throw new ApplicationErrorHandler(404, "Comment not found");
    } else {
      const deletedComment = comments.splice(commentIndex, 1);
      return deletedComment[0];
    }
  }
}

const comments = [
  new commentModel(
    1,
    1,
    1,
    " this is the Comment for Post with id 1 and userid 1"
  ),
  new commentModel(
    2,
    2,
    2,
    " this is the Comment for Post with id 2 and userid 2"
  ),
  new commentModel(
    3,
    1,
    1,
    " this is Another Comment for Post with id 1 and userid 1"
  ),
  new commentModel(
    4,
    2,
    2,
    " this is Another Comment for Post with id 2 and userid 2"
  ),
];

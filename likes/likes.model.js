import ApplicationErrorHandler from "../middlewares/ApplicationErrorHandler.js";

export default class likeModel {
  constructor(id, userId, postId) {
    this.id = id;
    this.userId = userId;
    this.postId = postId;
  }

   static getPostLikes(id){
        const postlikes = likes.filter(post=>post.id==id);
        if(postlikes.length==0){
            throw new ApplicationErrorHandler(404,"No likes in the post")
        }
        return postlikes.length;
    }

    static toggle(id, userId){
        const index = likes.findIndex(like=>like.postId == id && like.userId == userId);

        if(index == -1){
            const newLike = new likeModel(
                likes.length+1,
                userId,
                id,
            )
            likes.push(newLike);
            return 'Post Liked';
        }else{
            likes.splice(index , 1);
            return 'Post Unliked';
        }
    }
}

const likes = [
  new likeModel(1, 1, 1),
  new likeModel(2, 1, 1),
  new likeModel(3, 2, 2),
  new likeModel(4, 2, 2),
];
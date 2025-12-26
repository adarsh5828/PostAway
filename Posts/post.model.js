import ApplicationErrorHandler from  "../middlewares/ApplicationErrorHandler.js"

export default class PostModel {
  constructor(id, userId, caption, imageUrl) {
    this.id = id;
    this.userId = userId;
    this.caption = caption;
    this.imageUrl = imageUrl;
  }

  //   create a new post
  static create(userId, caption, imageUrl) {
    const post = new PostModel(posts.length + 1, userId, caption, imageUrl);
    posts.push(post);
    return post;
  }

  // get posts for a specific user
  static getUserPosts(userId) {
    const userPosts = posts.filter((user) => user.userId == userId);

    if (userPosts.length === 0) {
      throw new ApplicationErrorHandler(404,"No posts found for this user");
    }

    return userPosts;
  }
//   get post for the specific postId
static getPost(postId) {
    const PostIndex = posts.findIndex((post) => post.id === postId);

    console.log(PostIndex);

    if (PostIndex===-1) {
      throw new ApplicationErrorHandler(404,"No post found for this postId");
    }

    return posts[PostIndex];
  }



//   get all the posts
  static getAll() {
    return posts;
  }

//   update a specific post
  static update(id,updatedData) {
    const postIndex = posts.findIndex((post) => post.id === id);
    if (postIndex == -1) {
      throw new ApplicationErrorHandler(404,"Post Not Found");
    } else {
      posts[postIndex] = {
         ...posts[postIndex],
         ...updatedData
      };
      return posts[postIndex];
    }
  }
//    deleting a post by the post id
   static delete(id){
     const postIndex = posts.findIndex((post) => post.id === id);
    if (postIndex == -1) {
      throw new ApplicationErrorHandler(404,"Post Not Found");
    } else {
    const deletedPost =  posts.splice(postIndex,1);
    return deletedPost;
    }
     
   }
}

const posts = [
  new PostModel(
    1,
    1,
    "This is the post of user 1 with postId 1",
    "https://embedsocial.com/wp-content/uploads/2020/10/add-links-instagram-posts.jpg"
  ),
  new PostModel(
    2,
    2,
    "This is the post of user 2 with postId 2",
    "https://www.blog2social.com/en/faq/images/1680613355mceclip0.png"
  ),

  new PostModel(
    3,
    2,
    "This is the post of user 2 with postId 3",
    "https://cdn.taggbox.com/v7/https://taggbox.com/blog/wp-content/uploads/2024/02/How-to-Post-a-Link-on-Instagram-5-Ways-in-2024-1-1-scaled.jpg"
  ),
];

import express from "express";

import postController from "./post.controller.js";

import { upload } from "../middlewares/fileUpload.js";

const post = new postController();

const routes = express.Router();

routes.get("/all", post.getAllPosts);
routes.get("/:id", post.getPostById);
routes.get("/", post.getUserPosts);
routes.post("/",upload.single('imageUrl'), post.createPost);
routes.delete("/:id", post.deletePost);
routes.put("/:id",upload.single('imageUrl'), post.updatePost);

export default routes;

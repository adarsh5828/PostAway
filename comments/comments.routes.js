import express from "express";

import commentsController from "./comments.controller.js";

const comments= new commentsController();


const routes = express.Router();


routes.get("/:id",comments.retrieveAll);
routes.post("/:id",comments.createComment);
routes.delete("/:id",comments.deleteComment);
routes.put("/:id",comments.updateComment);


export default routes;
import express from "express";
import likesController from "./likes.controller.js";
const router = express.Router();

const likes= new likesController();


router.get('/:id' , likes.getPostLikes);
router.get('/toggle/:id' , likes.toggleLikes);




export default router;

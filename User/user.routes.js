import express from "express";

import userController from "./user.controller.js";

const routes = express.Router();

const usercontroller = new userController();


routes.post("/signup",usercontroller.signUp);
routes.post("/signin",usercontroller.signIn);

export default routes;
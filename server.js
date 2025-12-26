import express from "express";
import swagger from "swagger-ui-express";

import userRoutes from "./User/user.routes.js";
import postRoutes from "./Posts/post.routes.js";
import commentRoutes from "./comments/comments.routes.js";
import likeRoutes from "./likes/likes.routes.js";

import { errorHandler } from "./middlewares/ApplicationErrorHandler.js";
import {jwtAuthentication} from "./middlewares/jwtAuthentication.js";
import loggerMidddleware from "./middlewares/loggerMiddleware.js";

import apidoc from "./swagger.json" with {type:'json'};

const server=express();

server.use(express.json());

server.use('/api-docs',swagger.serve, swagger.setup(apidoc));

server.use(loggerMidddleware);

server.use("/api",userRoutes);
server.use("/api/posts",jwtAuthentication,postRoutes);
server.use("/api/comments",jwtAuthentication,commentRoutes)
server.use("api/likes",jwtAuthentication,likeRoutes);


server.use(errorHandler);

server.listen(3000,()=>{
    console.log("server is running on the post 3000");
})
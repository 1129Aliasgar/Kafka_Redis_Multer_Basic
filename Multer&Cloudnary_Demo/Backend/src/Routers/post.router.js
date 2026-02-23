import express from "express";
import { createPosts , getPosts } from "../controller/post.controller.js";
import multer from 'multer';

const Router = express.Router();
const upload = multer({ storage: multer.memoryStorage()})

Router.get("/post", getPosts);
Router.post("/post", upload.single('image') , createPosts);

export default Router;
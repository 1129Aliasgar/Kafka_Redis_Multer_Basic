import Post from "../Model/post.model.js";
import upload from "../service/cloudinary.js";

const getPosts = async (req, res) => {
  try {
    const result = await Post.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const createPosts = async (req, res) => {
  try {
    const imageurl = await upload(req.file.buffer);
    console.log(imageurl);
    const post = await Post.create({
      caption: req.body.caption,
      images: imageurl,
    });
    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res.status(500).json(error);
    console.log(error);
  }
};

export { getPosts, createPosts };

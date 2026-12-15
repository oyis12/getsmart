import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { uploadPostImage } from "../middlewares/upload.middleware.js";
import { createPost, getAllPosts, getPostById, updatePost  } from "../controllers/post.controller.js";

const router = express.Router();

router.get("/", getAllPosts)
router.get("/:id", getPostById)
router.post("/", protect,uploadPostImage.array("images", 2), createPost);

router.patch("/:id", protect,  uploadPostImage.array("images", 2), updatePost)




export default router;
import express from "express";
import Post from "../models/Post.js";
import User from "../models/User.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("userId", "username avatar")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a post
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const post = await Post.create({
      title,
      content,
      tags,
      userId: req.user.id,
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Vote on post
router.post("/:id/vote", authMiddleware, async (req, res) => {
  try {
    const { vote } = req.body; // 1 or -1
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Remove previous vote
    post.votes = post.votes.filter((v) => v.userId.toString() !== req.user.id);
    post.votes.push({ userId: req.user.id, vote });
    await post.save();

    // Update post owner's score
    const postOwner = await User.findById(post.userId);
    if (vote === 1) postOwner.score += 10;
    else postOwner.score -= 2;
    await postOwner.save();

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

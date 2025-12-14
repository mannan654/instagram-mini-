const express = require("express");
const Post = require("../models/Post");
const Comment = require("../models/Comment");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// create post
router.post("/", auth, async (req, res) => {
  const { imageUrl, caption } = req.body;

  const post = await Post.create({
    author: req.userId,
    imageUrl,
    caption
  });

  res.json(post);
});

// like post
router.post("/:postId/like", auth, async (req, res) => {
  const post = await Post.findById(req.params.postId);

  if (!post.likes.includes(req.userId)) {
    post.likes.push(req.userId);
    await post.save();
  }

  res.json({ message: "post liked" });
});

// unlike post
router.post("/:postId/unlike", auth, async (req, res) => {
  const post = await Post.findById(req.params.postId);

  post.likes.pull(req.userId);
  await post.save();

  res.json({ message: "post unliked" });
});

// comment on post
router.post("/:postId/comment", auth, async (req, res) => {
  const comment = await Comment.create({
    post: req.params.postId,
    author: req.userId,
    text: req.body.text
  });

  res.json(comment);
});

// feed
router.get("/feed", auth, async (req, res) => {
  const user = await User.findById(req.userId);

  const feedPosts = await Post.find({
    author: { $in: user.following }
  }).sort({ createdAt: -1 });

  res.json(feedPosts);
});

module.exports = router;

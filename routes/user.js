const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// Follow user
router.post("/follow/:userId", auth, async (req, res) => {
  const currentUser = await User.findById(req.userId);
  const targetUser = await User.findById(req.params.userId);

  currentUser.following.push(targetUser._id);
  targetUser.followers.push(currentUser._id);

  await currentUser.save();
  await targetUser.save();

  res.json({ message: "User followed" });
});

// Unfollow user
router.post("/unfollow/:userId", auth, async (req, res) => {
  const currentUser = await User.findById(req.userId);
  const targetUser = await User.findById(req.params.userId);

  currentUser.following.pull(targetUser._id);
  targetUser.followers.pull(currentUser._id);

  await currentUser.save();
  await targetUser.save();

  res.json({ message: "User unfollowed" });
});

module.exports = router;

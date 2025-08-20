const express = require("express");
const Review = require("../models/Review");
const { requireAuth } = require("../middleware/auth");
const router = express.Router();

router.get("/:productId", async (req, res) => {
  const reviews = await Review.find({ productId: req.params.productId }).populate("userId");
  res.json(reviews);
});

router.post("/", requireAuth, async (req, res) => {
  const review = new Review({ ...req.body, userId: req.user.id });
  await review.save();
  res.json(review);
});

module.exports = router;

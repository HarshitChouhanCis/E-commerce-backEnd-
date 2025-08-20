const express = require("express");
const Wishlist = require("../models/Wishlist");
const { requireAuth } = require("../middleware/auth");
const router = express.Router();

router.get("/", requireAuth, async (req, res) => {
  const wishlist = await Wishlist.findOne({ userId: req.user.id }).populate("productIds");
  res.json(wishlist);
});

router.post("/", requireAuth, async (req, res) => {
  const { productId } = req.body;
  let wishlist = await Wishlist.findOne({ userId: req.user.id });
  if (!wishlist) wishlist = new Wishlist({ userId: req.user.id, productIds: [] });
  if (!wishlist.productIds.some(id => id.toString() === productId)) {
    wishlist.productIds.push(productId);
  }
  await wishlist.save();
  res.json(wishlist);
});

module.exports = router;

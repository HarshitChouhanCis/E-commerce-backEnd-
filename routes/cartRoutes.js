const express = require("express");
const Cart = require("../models/Cart");
const { requireAuth } = require("../middleware/auth");
const router = express.Router();

router.get("/", requireAuth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id }).populate("items.productId");
  res.json(cart);
});

router.post("/", requireAuth, async (req, res) => {
  const { productId, quantity, price } = req.body;
  let cart = await Cart.findOne({ userId: req.user.id });
  if (!cart) cart = new Cart({ userId: req.user.id, items: [], totalPrice: 0 });

  cart.items.push({ productId, quantity, price });
  cart.totalPrice = (cart.totalPrice || 0) + price * quantity;
  await cart.save();
  res.json(cart);
});

router.delete("/", requireAuth, async (req, res) => {
  await Cart.findOneAndDelete({ userId: req.user.id });
  res.json({ message: "Cart cleared" });
});

module.exports = router;

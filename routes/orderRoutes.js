const express = require("express");
const Order = require("../models/Order");
const { requireAuth, requireRole } = require("../middleware/auth");
const router = express.Router();

// Place order
router.post("/", requireAuth, async (req, res) => {

  console.log(req.body);
  const order = new Order({ ...req.body, userId: req.user.id });
  await order.save();
  res.json(order);
});

// My orders
router.get("/me", requireAuth, async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).populate("items.productId");
  res.json(orders);
});

// Admin can update status
router.put("/:id/status", requireAuth, requireRole("admin"), async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, { orderStatus: req.body.orderStatus }, { new: true });
  res.json(order);
});

module.exports = router;

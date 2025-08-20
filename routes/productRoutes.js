const express = require("express");
const Product = require("../models/Product");
const { requireAuth, requireRole } = require("../middleware/auth");
const router = express.Router();

// Public
router.get("/", async (req, res) => {
  const products = await Product.find().populate("categoryId");
  res.json(products);
});
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id).populate("categoryId");
  res.json(product);
});

// Admin-only
router.post("/", requireAuth, requireRole("admin"), async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});
router.put("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});
router.delete("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

module.exports = router;

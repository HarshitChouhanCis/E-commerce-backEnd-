const express = require("express");
const Category = require("../models/Category");
const router = express.Router();

// Get categories
router.get("/", async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

// Create category
router.post("/", async (req, res) => {
  const category = new Category(req.body);
  await category.save();
  res.json(category);
});

module.exports = router;

const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  brand: String,
  stock: { type: Number, default: 0 },
  images: [String],
  attributes: { type: Map, of: String }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);

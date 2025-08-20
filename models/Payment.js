const mongoose = require("mongoose");
const paymentSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  paymentMethod: { type: String, enum: ["stripe", "razorpay", "paypal", "cod"], required: true },
  amount: Number,
  status: { type: String, enum: ["success", "failed", "pending"], default: "pending" },
  transactionId: String
}, { timestamps: true });

module.exports = mongoose.model("Payment", paymentSchema);

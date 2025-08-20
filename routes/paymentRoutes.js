const express = require("express");
const Payment = require("../models/Payment");
const router = express.Router();

// Create payment record
router.post("/", async (req, res) => {
  const payment = new Payment(req.body);
  await payment.save();
  res.json(payment);
});

// Get payments by user
router.get("/:userId", async (req, res) => {
  const payments = await Payment.find({ orderId: req.params.userId });
  res.json(payments);
});

module.exports = router;

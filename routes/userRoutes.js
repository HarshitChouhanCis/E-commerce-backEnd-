const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { signToken } = require("../utils/jwt");
const router = express.Router();

// Register

router.post("/register", async (req, res) => {
  console.log('req:', req.body);

  console.log("connected backend");
  try {
    const { name, email, passwordHash, role, address, phone } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already in use" });

    const hash = await bcrypt.hash(passwordHash, 10);
    const user = await User.create({ name, email, passwordHash: hash, role, address, phone });

    const token = signToken({ id: user._id, role: user.role, email: user.email });
    res.status(201).json({ message: "User registered", token, user: { id: user._id, name, email, role: user.role } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, passwordHash } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(passwordHash, user.passwordHash);
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });

  const token = signToken({ id: user._id, role: user.role, email: user.email });
  res.json({ message: "Login successful", token, user: { id: user._id, name: user.name, email, role: user.role } });
});

module.exports = router;

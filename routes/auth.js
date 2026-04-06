const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
  console.log("REQ.BODY:", req.body); // 👈 ye check kar
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: "User already exists" });
    else console.log("No existing user found with email:", email); // 👈 ye laga

    const hashedPassword = await bcrypt.hash(password, 10);

    user = new User({
      name,
      email,
      password: hashedPassword,
    });
 console.log("Saving user to database:", user); // 👈 ye laga
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ token, user });
    
  } catch (err) {
      console.error("SERVER ERROR:", err);  // 👈 Ye lagao
res.status(500).json({ msg: "Server Error" });  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ token, user });
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;
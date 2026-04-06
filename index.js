const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", require("./routes/auth"));

// 🔥 MongoDB connect + server start
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    app.listen(7000, () => {
      console.log("🚀 Server running on port 7000");
    });

  } catch (err) {
    console.error("❌ DB Connection Error:", err.message);
  }
};

startServer();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/authRoutes");

const app = express();

// Security middleware
app.use(helmet());

// Allow React frontend to communicate with backend
app.use(cors({
  origin: "http://localhost:5173"
}));

// Read JSON request data
app.use(express.json());

// Basic backend health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "MarketLink backend is running!"
  });
});

// Authentication APIs
app.use("/api/auth", authRoutes);

module.exports = app;

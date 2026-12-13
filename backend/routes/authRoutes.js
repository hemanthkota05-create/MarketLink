
const express = require("express");
const router = express.Router();

const {
  register,
  login
} = require("../controllers/authController");

const {
  verifyToken
} = require("../middleware/authMiddleware");

router.post("/register", register);

router.post("/login", login);

// Protected route: requires a valid JWT
router.get("/me", verifyToken, (req, res) => {
  res.json({
    success: true,
    message: "You are authenticated!",
    user: req.user
  });
});

module.exports = router;

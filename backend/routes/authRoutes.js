const express = require('express');
const router = express.Router();
const { loginUser, register, getCurrentUser } = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');

// Login
router.post("/login", loginUser);

// Register
router.post("/register", register);

// Get current user
router.get("/me", protect, getCurrentUser);

// Logout
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

module.exports = router;
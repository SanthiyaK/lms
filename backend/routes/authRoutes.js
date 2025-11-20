const express = require('express');
const router = express.Router();
const { loginUser, register } = require('../controllers/authController');

// Login
router.post("/login", loginUser);

// Register
router.post("/register", register);

// Logout
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});



module.exports = router;

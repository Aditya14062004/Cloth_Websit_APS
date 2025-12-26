const express = require("express");
const router = express.Router();

const {
  register,
  login,
  sendResetOtp,
  verifyResetOtp
} = require("../controllers/authController");

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Password reset
router.post("/reset-password/send-otp", sendResetOtp);
router.post("/reset-password/verify", verifyResetOtp);

module.exports = router;
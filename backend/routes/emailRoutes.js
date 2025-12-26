const express = require("express");
const router = express.Router();

const {
  sendEmailOtp,
  verifyEmailOtp
} = require("../controllers/emailController");

// Send OTP to email
router.post("/send-otp", sendEmailOtp);

// Verify email OTP
router.post("/verify-otp", verifyEmailOtp);

module.exports = router;
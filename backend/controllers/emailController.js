const EmailVerification = require("../models/EmailVerification");
const generateOtp = require("../utils/generateOtp");
const sendEmail = require("../utils/sendEmail");

/**
 * SEND OTP FOR EMAIL VERIFICATION
 */
exports.sendEmailOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const otp = generateOtp();
    const otpExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes

    await EmailVerification.findOneAndUpdate(
      { email },
      { otp, otpExpiry, isVerified: false },
      { upsert: true, new: true }
    );

    await sendEmail(email, "Email Verification OTP", `Your OTP is ${otp}`);

    res.json({
      success: true,
      message: "OTP sent to email"
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

/**
 * VERIFY EMAIL OTP
 */
exports.verifyEmailOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = await EmailVerification.findOne({ email });

    if (!record || record.otp !== otp || record.otpExpiry < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    record.isVerified = true;
    record.otp = undefined;
    record.otpExpiry = undefined;
    await record.save();

    res.json({
      success: true,
      message: "Email verified successfully"
    });
  } catch (error) {
    res.status(500).json({ message: "Email verification failed" });
  }
};
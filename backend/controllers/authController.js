const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const EmailVerification = require("../models/EmailVerification");
const generateOtp = require("../utils/generateOtp");
const sendEmail = require("../utils/sendEmail");

/**
 * REGISTER USER (Verified Email Only)
 */
exports.register = async (req, res) => {
  try {
    const { name, email, password, age } = req.body;

    const verified = await EmailVerification.findOne({
      email,
      isVerified: true
    });

    if (!verified) {
      return res.status(400).json({ message: "Email not verified" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      age
    });

    res.status(201).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Registration failed" });
  }
};

/**
 * LOGIN USER
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
};

/**
 * SEND OTP FOR PASSWORD RESET
 */
exports.sendResetOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const otp = generateOtp();
    const otpExpiry = Date.now() + 10 * 60 * 1000;

    await EmailVerification.findOneAndUpdate(
      { email },
      { otp, otpExpiry },
      { new: true }
    );

    await sendEmail(email, "Password Reset OTP", `Your OTP is ${otp}`);

    res.json({ success: true, message: "Reset OTP sent" });
  } catch (error) {
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

/**
 * VERIFY OTP & RESET PASSWORD
 */
exports.verifyResetOtp = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    const record = await EmailVerification.findOne({ email });

    if (!record || record.otp !== otp || record.otpExpiry < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await User.findOneAndUpdate(
      { email },
      { password: hashedPassword }
    );

    record.otp = undefined;
    record.otpExpiry = undefined;
    await record.save();

    res.json({ success: true, message: "Password reset successful" });
  } catch (error) {
    res.status(500).json({ message: "Password reset failed" });
  }
};
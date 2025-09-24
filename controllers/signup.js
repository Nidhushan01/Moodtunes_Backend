import userService from "../services/signup.js";
import OTP from "../models/otp.js";
import sendOTP from "../utils/mailer.js";

async function createUser(req, res) {
  try {
    const { name, email, password } = req.body;

    // All fields required
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    // Check if user already exists
    const existingUser = await userService.findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Generate OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTP
    await OTP.create({ email, otp: otpCode });

    // Send OTP to email
    await sendOTP(email, otpCode);

    res.status(200).json({ message: "OTP sent to email. Verify to complete registration." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || "Internal server error" });
  }
}

async function verifyOTP(req, res) {
  try {
    const { name, email, otp, password } = req.body;

    // Verify OTP and create user
    const user = await userService.verifyOTP(name, email, otp, password);

    res.status(200).json({ message: "Registration complete. You can now log in.", user });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
}

export { createUser, verifyOTP };

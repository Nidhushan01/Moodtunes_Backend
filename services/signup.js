import User from "../models/user.js";
import OTP from "../models/otp.js";
import bcrypt from "bcrypt";

// Find user by email
async function findUserByEmail(email) {
  return await User.findOne({ email });
}

// Create a user after OTP verification
async function createUser({ name, email, password }) {
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    name,
    email,
    password: hashedPassword,
    isVerified: true,
  });

  return await newUser.save();
}

async function verifyOTP(name, email, otp, password) {
  const storedOTP = await OTP.findOne({ email, otp });

  if (!storedOTP) {
    throw new Error("Invalid or expired OTP");
  }

  // Delete OTP after verification
  await OTP.deleteOne({ email, otp });

  return await createUser({ name, email, password });
}

export default { findUserByEmail, createUser, verifyOTP };

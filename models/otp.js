import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },   // user’s email
  otp: { type: String, required: true },     // 6-digit OTP
  createdAt: { type: Date, default: Date.now, expires: 300 } 
  // `expires: 300` = MongoDB TTL index → auto delete document after 5 minutes
});

const OTP = mongoose.model("OTP", otpSchema);
export default OTP;

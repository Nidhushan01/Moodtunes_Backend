import express from "express";
import { createUser, verifyOTP } from "../controllers/signup.js";

const router = express.Router();

// Step 1: Register & send OTP
router.post("/register", createUser);

// Step 2: Verify OTP and create account
router.post("/verify-otp", verifyOTP);

export default router;

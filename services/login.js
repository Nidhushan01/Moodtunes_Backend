import bcrypt from "bcrypt";
import User from "../models/user.js";
import { generateToken } from "../utils/jwtUtils.js";   // <-- named import

async function login(email, password) {
  const existingUser = await User.findOne({ email });

  if (!existingUser) {
    throw new Error("User not found");
  }

  const isPasswordValid = await bcrypt.compare(password, existingUser.password);
  if (!isPasswordValid) {
    throw new Error("Invalid password");
  }

  const token = generateToken(existingUser);

  return {
    token,
    user: {
      name: existingUser.name,
      email: existingUser.email,
    },
  };
}

export default login;

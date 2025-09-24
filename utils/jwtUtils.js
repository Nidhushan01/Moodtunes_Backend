import jwt from "jsonwebtoken";
import secretkey from "../config/jwtconfig.js";

export function generateToken(user) {
  const payload = {
    id: user._id,
    email: user.email,
  };

  return jwt.sign(payload, secretkey, { expiresIn: "1h" });
}

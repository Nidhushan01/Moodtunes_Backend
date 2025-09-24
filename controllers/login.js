import loginService from "../services/login.js";

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const { token, user } = await loginService(email, password);

    res.status(200).json({
      token,
      message: "Login successful",
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message || "Login failed" });
  }
}

export { login };

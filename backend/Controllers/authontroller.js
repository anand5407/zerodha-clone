const { userModel: User } = require("../model/userModel");
const { createSecretToken } = require("../util/SecreatTocken");
const bcrypt = require("bcrypt");

const COOKIE_MAX_AGE = 3 * 24 * 60 * 60 * 1000;
const cookieOptions = () => ({
  httpOnly: true,
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  secure: process.env.NODE_ENV === "production",
  maxAge: COOKIE_MAX_AGE,
});

const publicUser = (user) => ({
  id: user._id,
  username: user.username,
  email: user.email,
});

module.exports.Signup = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const username = req.body.username?.trim();
    const { password } = req.body;

    if (!email || !username || typeof password !== "string" || password.length < 8) {
      return res.status(400).json({ message: "Valid email, username, and password are required" });
    }

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(409).json({ message: "Email or username is already registered" });
    }

    const user = await User.create({ email, password, username });
    const token = createSecretToken(user._id);
    res.cookie("token", token, cookieOptions());
    return res.status(201).json({
      message: "Account created",
      success: true,
      user: publicUser(user),
    });
  } catch (error) {
    console.error("Signup failed:", error);
    return res.status(500).json({ message: "Unable to create account" });
  }
};

module.exports.Login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const token = createSecretToken(user._id);
    res.cookie("token", token, cookieOptions());

    return res.status(200).json({
      message: "Login successful",
      success: true,
      user: publicUser(user),
    });
  } catch (error) {
    console.error("Login failed:", error);
    return res.status(500).json({ message: "Unable to log in" });
  }
};

module.exports.CurrentUser = (req, res) => {
  return res.json({ user: publicUser(req.user) });
};

module.exports.Logout = (req, res) => {
  const { maxAge, ...options } = cookieOptions();
  res.clearCookie("token", options);
  return res.status(200).json({ success: true });
};
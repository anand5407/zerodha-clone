const jwt = require("jsonwebtoken");
const { userModel } = require("../model/userModel");

module.exports = async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const { id } = jwt.verify(token, process.env.TOKEN_KEY);
    const user = await userModel.findById(id).select("username email");
    if (!user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ message: "Authentication required" });
  }
};
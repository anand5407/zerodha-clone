const { Signup, Login, CurrentUser, Logout } = require("../Controllers/authontroller");
const authMiddleware = require("../Middlewares/authMiddleware");
const router = require("express").Router();

router.post("/signup", Signup);
router.post("/login", Login);
router.get("/me", authMiddleware, CurrentUser);
router.post("/logout", authMiddleware, Logout);

module.exports = router;
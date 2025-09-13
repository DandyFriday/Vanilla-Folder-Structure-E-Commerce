const express = require("express");
const { getProfile } = require("../controllers/userController");
const auth = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/profile", auth, getProfile);

module.exports = router;
const express = require("express");
const { addFavorite } = require("../controllers/favoriteController");
const auth = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", auth, addFavorite);

module.exports = router;
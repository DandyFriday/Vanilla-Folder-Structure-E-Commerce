const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/UserModel");
const { formatResponse } = require("../utils/formatResponse");
const statusCodes = require("../utils/statusCodes");

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    let user = await User.findOne({ email });
    if (user) {
      return res
        .status(statusCodes.BAD_REQUEST)
        .json(formatResponse(false, "User already exists"));
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user = new User({ username, email, password: hashedPassword });
    await user.save();

    res
      .status(statusCodes.CREATED)
      .json(formatResponse(true, "User registered successfully", user));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Server error", err.message));
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(statusCodes.UNAUTHORIZED)
        .json(formatResponse(false, "Invalid credentials"));
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(statusCodes.UNAUTHORIZED)
        .json(formatResponse(false, "Invalid credentials"));
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json(formatResponse(true, "Login successful", { token }));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Server error", err.message));
  }
};
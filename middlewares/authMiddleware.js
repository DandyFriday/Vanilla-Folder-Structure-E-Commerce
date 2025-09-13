const jwt = require("jsonwebtoken");
const User = require("../models/UserModel");
const { formatResponse } = require("../utils/formatResponse");
const statusCodes = require("../utils/statusCodes");

const auth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res
        .status(statusCodes.UNAUTHORIZED)
        .json(formatResponse(false, "No token, authorization denied"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    next();
  } catch (err) {
    res
      .status(statusCodes.UNAUTHORIZED)
      .json(formatResponse(false, "Token invalid or expired"));
  }
};

module.exports = auth;

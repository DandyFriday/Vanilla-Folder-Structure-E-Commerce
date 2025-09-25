// const jwt = require("jsonwebtoken");
// const User = require("../models/UserModel");
// const { formatResponse } = require("../utils/formatResponse");
// const statusCodes = require("../utils/statusCodes");

// const auth = async (req, res, next) => {
//   try {
//     const token = req.header("Authorization")?.replace("Bearer ", "");
//     if (!token) {
//       return res
//         .status(statusCodes.UNAUTHORIZED)
//         .json(formatResponse(false, "No token, authorization denied"));
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = await User.findById(decoded.id).select("-password");
//     next();
//   } catch (err) {
//     res
//       .status(statusCodes.UNAUTHORIZED)
//       .json(formatResponse(false, "Token invalid or expired"));
//   }
// };

// module.exports = auth;





const jwt = require("jsonwebtoken");
const User = require("../models/UserModel");
const { formatResponse } = require("../utils/formatResponse");
const statusCodes = require("../utils/statusCodes");

const auth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    console.log("🔑 Token received:", token);

    if (!token) {
      return res
        .status(statusCodes.UNAUTHORIZED)
        .json(formatResponse(false, "No token, authorization denied"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Decoded JWT:", decoded);

    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res
        .status(statusCodes.UNAUTHORIZED)
        .json(formatResponse(false, "User not found"));
    }

    console.log("👤 Authenticated User:", req.user.email);
    next();
  } catch (err) {
    console.error("❌ JWT Error:", err.message);
    res
      .status(statusCodes.UNAUTHORIZED)
      .json(formatResponse(false, "Token invalid or expired"));
  }
};

module.exports = auth;

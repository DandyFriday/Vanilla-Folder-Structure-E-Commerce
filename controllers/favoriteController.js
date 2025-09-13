const User = require("../models/UserModel");
const Product = require("../models/ProductModel");
const { formatResponse } = require("../utils/formatResponse");
const statusCodes = require("../utils/statusCodes");

exports.addFavorite = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await Product.findById(productId);

    if (!product) {
      return res
        .status(statusCodes.NOT_FOUND)
        .json(formatResponse(false, "Product not found"));
    }

    const user = await User.findById(req.user.id);
    if (user.favorites.includes(productId)) {
      return res
        .status(statusCodes.BAD_REQUEST)
        .json(formatResponse(false, "Product already in favorites"));
    }

    user.favorites.push(productId);
    await user.save();

    res.json(formatResponse(true, "Product added to favorites", user.favorites));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Error adding favorite", err.message));
  }
};

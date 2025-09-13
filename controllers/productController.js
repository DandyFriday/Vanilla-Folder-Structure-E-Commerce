const Product = require("../models/ProductModel");
const { formatResponse } = require("../utils/formatResponse");
const statusCodes = require("../utils/statusCodes");

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(formatResponse(true, "Products fetched", products));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Error fetching products", err.message));
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(statusCodes.NOT_FOUND)
        .json(formatResponse(false, "Product not found"));
    }
    res.json(formatResponse(true, "Product fetched", product));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Error fetching product", err.message));
  }
};
const Product = require("../models/ProductModel");
const { formatResponse } = require("../utils/formatResponse");
const statusCodes = require("../utils/statusCodes");

// ---------------- CRUD ---------------- //

// Create a product
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;

    const product = new Product({ name, description, price, stock });
    await product.save();

    res
      .status(statusCodes.CREATED)
      .json(formatResponse(true, "Product created successfully", product));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Error creating product", err.message));
  }
};

// Get all products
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

// Get product by ID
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

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, description, price, stock },
      { new: true }
    );

    if (!product) {
      return res
        .status(statusCodes.NOT_FOUND)
        .json(formatResponse(false, "Product not found"));
    }

    res.json(formatResponse(true, "Product updated successfully", product));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Error updating product", err.message));
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res
        .status(statusCodes.NOT_FOUND)
        .json(formatResponse(false, "Product not found"));
    }

    res.json(formatResponse(true, "Product deleted successfully", product));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Error deleting product", err.message));
  }
};

// ---------------- FAVORITES & ORDERS ---------------- //

// Add product to favorites (requires auth)
exports.addProductToFavorites = async (req, res) => {
  try {
    const user = req.user.id; // from auth middleware
    const productId = req.params.id;

    const Favorite = require("../models/FavoriteModel");
    const newFavorite = new Favorite({ user, product: productId });
    await newFavorite.save();

    res.json(formatResponse(true, "Product added to favorites", newFavorite));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Error adding to favorites", err.message));
  }
};

// Place an order for a product (requires auth)
exports.orderProduct = async (req, res) => {
  try {
    const user = req.user.id; // from auth middleware
    const productId = req.params.id;
    const { quantity } = req.body;

    const Order = require("../models/OrderModel");
    const newOrder = new Order({ user, product: productId, quantity });
    await newOrder.save();

    res.json(formatResponse(true, "Order placed successfully", newOrder));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Error placing order", err.message));
  }
};
const express = require("express");
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  addProductToFavorites,
  orderProduct,
} = require("../controllers/productController");

const auth = require("../middlewares/authMiddleware");

const router = express.Router();

// CRUD
router.post("/", auth, createProduct);         // Create product
router.get("/", getAllProducts);               // Get all products
router.get("/:id", getProductById);            // Get single product
router.put("/:id", auth, updateProduct);       // Update product
router.delete("/:id", auth, deleteProduct);    // Delete product

// Favorites & Orders
router.post("/:id/favorite", auth, addProductToFavorites);
router.post("/:id/order", auth, orderProduct);

module.exports = router;
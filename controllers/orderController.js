// const Order = require("../models/OrderModel");
// const { formatResponse } = require("../utils/formatResponse");
// const statusCodes = require("../utils/statusCodes");

// exports.placeOrder = async (req, res) => {
//   try {
//     console.log("🟢 Incoming Order Body:", req.body);

//     const { products, price } = req.body || {};

//     // Validate request body
//     if (!products || !Array.isArray(products) || products.length === 0) {
//       return res
//         .status(statusCodes.BAD_REQUEST)
//         .json(formatResponse(false, "Products are required"));
//     }

//     if (!price) {
//       return res
//         .status(statusCodes.BAD_REQUEST)
//         .json(formatResponse(false, "Price is required"));
//     }

//     // Create new order
//     const order = new Order({
//       user: req.user?.id,
//       products,
//       price,
//     });

//     await order.save();

//     res
//       .status(statusCodes.CREATED)
//       .json(formatResponse(true, "Order placed successfully", order));
//   } catch (err) {
//     console.error("❌ Order Error:", err.message);
//     res
//       .status(statusCodes.INTERNAL_SERVER_ERROR)
//       .json(formatResponse(false, "Order placement failed", err.message));
//   }
// };




const Order = require("../models/OrderModel");
const { formatResponse } = require("../utils/formatResponse");
const statusCodes = require("../utils/statusCodes");

// ---------------------- PLACE ORDER ----------------------
exports.placeOrder = async (req, res) => {
  try {
    console.log("🟢 Incoming Order Body:", req.body);

    const { products, price } = req.body || {};

    // Validate request body
    if (!products || !Array.isArray(products) || products.length === 0) {
      return res
        .status(statusCodes.BAD_REQUEST)
        .json(formatResponse(false, "Products are required"));
    }

    if (!price) {
      return res
        .status(statusCodes.BAD_REQUEST)
        .json(formatResponse(false, "Price is required"));
    }

    // Create new order
    const order = new Order({
      user: req.user?.id,
      products,
      price,
    });

    await order.save();

    res
      .status(statusCodes.CREATED)
      .json(formatResponse(true, "Order placed successfully", order));
  } catch (err) {
    console.error("❌ Order Error:", err.message);
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Order placement failed", err.message));
  }
};

// ---------------------- GET ALL ORDERS ----------------------
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "username email");

    res
      .status(statusCodes.OK)
      .json(formatResponse(true, "Orders fetched successfully", orders));
  } catch (err) {
    console.error("❌ Get Orders Error:", err.message);
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Failed to fetch orders", err.message));
  }
};

// ---------------------- GET ORDER BY ID ----------------------
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("user", "username email");

    if (!order) {
      return res
        .status(statusCodes.NOT_FOUND)
        .json(formatResponse(false, "Order not found"));
    }

    res
      .status(statusCodes.OK)
      .json(formatResponse(true, "Order fetched successfully", order));
  } catch (err) {
    console.error("❌ Get Order Error:", err.message);
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Failed to fetch order", err.message));
  }
};

// ---------------------- UPDATE ORDER ----------------------
exports.updateOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const updates = req.body;

    const order = await Order.findByIdAndUpdate(orderId, updates, { new: true });

    if (!order) {
      return res
        .status(statusCodes.NOT_FOUND)
        .json(formatResponse(false, "Order not found"));
    }

    res
      .status(statusCodes.OK)
      .json(formatResponse(true, "Order updated successfully", order));
  } catch (err) {
    console.error("❌ Update Order Error:", err.message);
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Order update failed", err.message));
  }
};

// ---------------------- DELETE ORDER ----------------------
exports.deleteOrder = async (req, res) => {
  try {
    const orderId = req.params.id;

    const order = await Order.findByIdAndDelete(orderId);

    if (!order) {
      return res
        .status(statusCodes.NOT_FOUND)
        .json(formatResponse(false, "Order not found"));
    }

    res
      .status(statusCodes.OK)
      .json(formatResponse(true, "Order deleted successfully", order));
  } catch (err) {
    console.error("❌ Delete Order Error:", err.message);
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Order deletion failed", err.message));
  }
};
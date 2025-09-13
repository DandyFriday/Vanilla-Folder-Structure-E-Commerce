const Order = require("../models/OrderModel");
const { formatResponse } = require("../utils/formatResponse");
const statusCodes = require("../utils/statusCodes");

exports.placeOrder = async (req, res) => {
  try {
    const { products } = req.body; // [{ productId, quantity }]
    const order = new Order({ user: req.user.id, products });

    await order.save();
    res
      .status(statusCodes.CREATED)
      .json(formatResponse(true, "Order placed successfully", order));
  } catch (err) {
    res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json(formatResponse(false, "Order placement failed", err.message));
  }
};

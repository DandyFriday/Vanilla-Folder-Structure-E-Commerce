// const express = require("express");
// const { placeOrder, updateOrder } = require("../controllers/orderController");
// const auth = require("../middlewares/authMiddleware");

// const router = express.Router();

// // POST /api/orders
// router.post("/", auth, placeOrder);

// // PUT /api/orders/:id
// router.put("/:id", auth, updateOrder);

// module.exports = router;




const express = require("express");
const {
  placeOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");
const auth = require("../middlewares/authMiddleware");

const router = express.Router();

// CREATE
router.post("/", auth, placeOrder);

// READ
router.get("/", auth, getOrders);
router.get("/:id", auth, getOrderById);

// UPDATE
router.put("/:id", auth, updateOrder);

// DELETE
router.delete("/:id", auth, deleteOrder);

module.exports = router;
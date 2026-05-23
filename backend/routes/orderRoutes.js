const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  uploadExcelOrders,
} = require("../controllers/orderController");

// CREATE ORDER
router.post("/", authMiddleware, createOrder);

// GET ALL ORDERS
router.get("/", authMiddleware, getOrders);

// UPLOAD EXCEL
router.post(
  "/upload-excel",
  authMiddleware,
  upload.single("file"),
  uploadExcelOrders,
);

// GET SINGLE ORDER
router.get("/:orderId", authMiddleware, getOrderById);

// UPDATE ORDER
router.put("/:orderId", authMiddleware, updateOrder);

// DELETE ORDER
router.delete("/:orderId", authMiddleware, deleteOrder);

module.exports = router;

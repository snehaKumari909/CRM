const Order = require("../models/Order");
const ExcelJS = require("exceljs");

// CREATE ORDER
exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create({
      ...req.body,

      created_by: req.user.id,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL ORDERS
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("created_by", "name email");

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET SINGLE ORDER
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      id: req.params.orderId,
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE ORDER
exports.updateOrder = async (req, res) => {
  try {
    const updatedOrder = await Order.findOneAndUpdate(
      { id: req.params.orderId },

      req.body,

      { new: true },
    );

    if (!updatedOrder) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE ORDER
exports.deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findOneAndDelete({
      id: req.params.orderId,
    });

    if (!deletedOrder) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json({
      message: "Order deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
exports.uploadExcelOrders = async (req, res) => {
  try {
    // Check file exists
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const workbook = new ExcelJS.Workbook();

    // Read uploaded file
    await workbook.xlsx.readFile(req.file.path);

    const worksheet = workbook.worksheets[0];

    const orders = [];

    // Loop through rows
    worksheet.eachRow((row, rowNumber) => {
      // Skip header row
      if (rowNumber === 1) return;

      const validStatuses = [
        "Draft",
        "In Production",
        "Dispatched",
        "Delivered",
      ];

      let status = row.getCell(7).value
        ? row.getCell(7).value.toString().trim()
        : "Draft";

      // Prevent invalid values
      if (!validStatuses.includes(status)) {
        status = "Draft";
      }

      const order = {
        sales_order_ref: row.getCell(1).value,

        buyer_po_ref: row.getCell(2).value,

        buyer_name: row.getCell(3).value,

        entry_date: row.getCell(4).value,

        factory_inform_date: row.getCell(5).value,

        factory: row.getCell(6).value,

        status,

        created_by: req.user.id,
      };

      orders.push(order);
    });

    // Insert into DB
    await Order.insertMany(orders);

    res.json({
      message: `${orders.length} orders uploaded successfully`,

      orders,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

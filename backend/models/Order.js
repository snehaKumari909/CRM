const mongoose = require("mongoose");

const { v4: uuidv4, stringify } = require("uuid"); //Used to generate unique IDs.
const orderSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: uuidv4,
    },

    sales_order_ref: {
      type: String,
      required: true,
    },

    buyer_po_ref: String,

    buyer_name: String,

    entry_date: String,

    factory_inform_date: String,

    factory: String,

    status: {
      type: String,
      enum: ["Draft", "In Production", "Dispatched", "Delivered"],
      default: "Draft",
    },

    items: [
      {
        product_name: String,
        quantity: Number,
        price: Number,
      },
    ],

    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Order", orderSchema);

const mongoose = require("mongoose");

const OrdersSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  product: {
    type: String,
    enum: ["CNC", "MIS"],
    default: "CNC",
  },
  name: String,
  qty: Number,
  price: Number,
  mode: String,
});

module.exports = OrdersSchema;

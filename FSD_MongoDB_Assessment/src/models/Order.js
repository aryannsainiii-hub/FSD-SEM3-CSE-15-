const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true
  },
  productName: { type: String, required: true },
  price: { type: Number, required: true, min: 0.01 },
  quantity: { type: Number, required: true, min: 1 }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, "User name is required"],
    trim: true
  },
  products: {
    type: [orderItemSchema],
    validate: {
      validator: value => Array.isArray(value) && value.length > 0,
      message: "An order must contain at least one product"
    }
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0.01
  },
  orderStatus: {
    type: String,
    enum: ["Placed", "Shipped", "Delivered"],
    default: "Placed"
  },
  orderDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);

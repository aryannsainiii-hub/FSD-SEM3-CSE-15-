const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, "User name is required"],
    trim: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: [true, "Product reference is required"]
  },
  quantity: {
    type: Number,
    required: [true, "Quantity is required"],
    min: [1, "Quantity must be greater than zero"],
    validate: {
      validator: Number.isInteger,
      message: "Quantity must be a whole number"
    }
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});

cartSchema.index({ userName: 1, productId: 1 }, { unique: true });

module.exports = mongoose.model("Cart", cartSchema);

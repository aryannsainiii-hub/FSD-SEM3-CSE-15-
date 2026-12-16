const Cart = require("../models/Cart");
const Product = require("../models/Product");

exports.addToCart = async (req, res, next) => {
  try {
    const { userName, productId, quantity } = req.body;
    if (!userName || !productId || quantity === undefined) {
      return res.status(400).json({ success: false, message: "userName, productId and quantity are required" });
    }
    if (!Number.isInteger(Number(quantity)) || Number(quantity) <= 0) {
      return res.status(400).json({ success: false, message: "Quantity must be a whole number greater than zero" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: "Product does not exist" });
    if (product.stock < Number(quantity)) {
      return res.status(400).json({ success: false, message: "Insufficient product stock" });
    }

    const existing = await Cart.findOne({ userName, productId });
    if (existing) {
      const newQuantity = existing.quantity + Number(quantity);
      if (newQuantity > product.stock) {
        return res.status(400).json({ success: false, message: "Requested quantity exceeds available stock" });
      }
      existing.quantity = newQuantity;
      await existing.save();
      return res.status(200).json({ success: true, message: "Cart quantity updated", data: existing });
    }

    const item = await Cart.create({ userName, productId, quantity: Number(quantity) });
    res.status(201).json({ success: true, data: item });
  } catch (err) { next(err); }
};

exports.getUserCart = async (req, res, next) => {
  try {
    const items = await Cart.find({ userName: req.params.userName }).populate("productId");
    res.status(200).json({ success: true, count: items.length, data: items });
  } catch (err) { next(err); }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    if (!Number.isInteger(Number(quantity)) || Number(quantity) <= 0) {
      return res.status(400).json({ success: false, message: "Quantity must be a whole number greater than zero" });
    }
    const item = await Cart.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Cart item not found" });

    const product = await Product.findById(item.productId);
    if (!product) return res.status(404).json({ success: false, message: "Product does not exist" });
    if (Number(quantity) > product.stock) {
      return res.status(400).json({ success: false, message: "Requested quantity exceeds available stock" });
    }

    item.quantity = Number(quantity);
    await item.save();
    res.status(200).json({ success: true, data: item });
  } catch (err) { next(err); }
};

exports.removeCartItem = async (req, res, next) => {
  try {
    const item = await Cart.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Cart item not found" });
    res.status(200).json({ success: true, message: "Item removed from cart" });
  } catch (err) { next(err); }
};
//
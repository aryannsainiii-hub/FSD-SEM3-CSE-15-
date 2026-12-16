const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const Cart = require("../models/Cart");

exports.placeOrder = async (req, res, next) => {
  try {
    const { userName, products } = req.body;
    if (!userName || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ success: false, message: "userName and a non-empty products array are required" });
    }

    // Validate every requested item before changing any stock.
    const prepared = [];
    for (const item of products) {
      if (!item.productId || !Number.isInteger(Number(item.quantity)) || Number(item.quantity) <= 0) {
        return res.status(400).json({ success: false, message: "Each product needs a valid productId and positive whole-number quantity" });
      }
      if (!mongoose.isValidObjectId(item.productId)) {
        return res.status(400).json({ success: false, message: "Invalid product ID" });
      }
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ success: false, message: `Product ${item.productId} was not found` });
      if (product.stock < Number(item.quantity)) {
        return res.status(400).json({ success: false, message: `Insufficient stock for ${product.productName}` });
      }
      prepared.push({
        product,
        quantity: Number(item.quantity),
        orderItem: {
          productId: product._id,
          productName: product.productName,
          price: product.price,
          quantity: Number(item.quantity)
        }
      });
    }

    const totalAmount = prepared.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const order = await Order.create({
      userName,
      products: prepared.map(item => item.orderItem),
      totalAmount: Number(totalAmount.toFixed(2)),
      orderStatus: "Placed"
    });

    // Reduce stock only after the order has been saved successfully.
    for (const item of prepared) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity }
      });
      await Cart.deleteOne({ userName, productId: item.product._id });
    }

    res.status(201).json({ success: true, message: "Order placed successfully", data: order });
  } catch (err) { next(err); }
};

exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ orderDate: -1 });
    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (err) { next(err); }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.status(200).json({ success: true, data: order });
  } catch (err) { next(err); }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { orderStatus } = req.body;
    if (!["Shipped", "Delivered"].includes(orderStatus)) {
      return res.status(400).json({ success: false, message: "Status can only be updated to Shipped or Delivered" });
    }
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    if (order.orderStatus === "Delivered" || (order.orderStatus === "Shipped" && orderStatus === "Shipped")) {
      return res.status(400).json({ success: false, message: "This order status cannot be changed to the requested value" });
    }

    order.orderStatus = orderStatus;
    await order.save();
    res.status(200).json({ success: true, message: "Order status updated", data: order });
  } catch (err) { next(err); }
};

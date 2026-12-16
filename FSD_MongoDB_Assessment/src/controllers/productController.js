const Product = require("../models/Product");

exports.createProduct = async (req, res, next) => {
  try {
    const { productName, category, price, stock, description } = req.body;
    if (!productName || !category || price === undefined || stock === undefined || !description) {
      return res.status(400).json({ success: false, message: "All product fields are required" });
    }
    if (Number(price) <= 0 || Number(stock) < 0 || !Number.isInteger(Number(stock))) {
      return res.status(400).json({ success: false, message: "Price must be greater than zero and stock must be a non-negative whole number" });
    }
    const product = await Product.create({
      productName, category, price: Number(price), stock: Number(stock), description
    });
    res.status(201).json({ success: true, data: product });
  } catch (err) { next(err); }
};

exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: products.length, data: products });
  } catch (err) { next(err); }
};

exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.status(200).json({ success: true, data: product });
  } catch (err) { next(err); }
};

exports.updateProduct = async (req, res, next) => {
  try {
    if (req.body.price !== undefined && Number(req.body.price) <= 0) {
      return res.status(400).json({ success: false, message: "Price must be greater than zero" });
    }
    if (req.body.stock !== undefined &&
        (Number(req.body.stock) < 0 || !Number.isInteger(Number(req.body.stock)))) {
      return res.status(400).json({ success: false, message: "Stock cannot be negative and must be a whole number" });
    }
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.status(200).json({ success: true, data: product });
  } catch (err) { next(err); }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (err) { next(err); }
};

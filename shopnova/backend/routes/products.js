const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect } = require('./auth');

// @route   GET /api/products
// @desc    Get all products
// @access  Public
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({ success: true, products });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

// @route   POST /api/products
// @desc    Create a product
// @access  Private/Admin
router.post('/', protect, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(401).json({ success: false, message: 'Not authorized as an admin' });
    }
    const product = new Product({
      name: req.body.name || 'Sample name',
      price: req.body.price || 0,
      description: req.body.description || 'Sample description',
      image: req.body.image || '/images/sample.jpg',
      category: req.body.category || 'Sample category',
      stock: req.body.stock || 0,
    });
    const createdProduct = await product.save();
    res.status(201).json({ success: true, product: createdProduct });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

module.exports = router;

const express = require('express');
const Product = require('../models/Product');
const { protect, admin } = require('../middlewares/authMiddleware');
const router = express.Router();
const { adminLogin } = require('../controllers/adminController');

router.post('/login', adminLogin);

// Example admin-only: get all products (no pagination)
router.get('/products', protect, admin, async (req, res, next) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    next(err);
  }
});

module.exports = router;

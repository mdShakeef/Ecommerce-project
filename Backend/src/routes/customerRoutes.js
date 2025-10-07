const express = require('express');
const { getCart, addToCart, removeFromCart, clearCart } = require('../controllers/customerController');
const { protect } = require('../middlewares/authMiddleware');
const router = express.Router();

router.get('/cart', protect, getCart);
router.post('/cart/add', protect, addToCart);
router.post('/cart/remove', protect, removeFromCart);
router.delete('/cart/clear', protect, clearCart);

module.exports = router;

const express = require('express');
const { 
  createOrder, 
  getMyOrders, 
  getAllOrders, 
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  deleteOrder
} = require('../controllers/orderController');
const { protect, admin } = require('../middlewares/authMiddleware');
const router = express.Router();

// Customer routes
router.post('/', protect, createOrder);
router.get('/myorders', protect, getMyOrders);

// Admin routes
router.get('/', protect, admin, getAllOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/pay', protect, admin, updateOrderToPaid);
router.put('/:id/deliver', protect, admin, updateOrderToDelivered);
router.delete('/:id', protect, admin, deleteOrder);

module.exports = router;

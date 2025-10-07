const express = require('express');
const router = express.Router();
const { uploadProfileImage, uploadProductImage, uploadProductImages } = require('../controllers/uploadController');
const { protect, admin } = require('../middlewares/authMiddleware');
const upload = require('../config/multerConfig');

// Profile image upload
router.route('/profile').post(protect, upload.single('image'), uploadProfileImage);

// Product image upload routes (admin only)
router.route('/product').post(protect, admin, upload.single('image'), uploadProductImage);
router.route('/products').post(protect, admin, upload.array('images', 5), uploadProductImages);

module.exports = router;

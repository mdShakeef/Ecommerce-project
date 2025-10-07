const User = require('../models/User');
const path = require('path');

exports.uploadProfileImage = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (user) {
            user.image = `/${req.file.path}`;
            const updatedUser = await user.save();
            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                isAdmin: updatedUser.isAdmin,
                image: updatedUser.image,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (err) {
        next(err);
    }
};

// Upload product image
exports.uploadProductImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        // Return the file path that can be accessed via the server
        const imagePath = `/uploads/${req.file.filename}`;
        
        res.status(200).json({
            message: 'Image uploaded successfully',
            imagePath: imagePath,
            filename: req.file.filename
        });
    } catch (err) {
        next(err);
    }
};

// Upload multiple product images
exports.uploadProductImages = async (req, res, next) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: 'No files uploaded' });
        }

        // Return array of file paths
        const imagePaths = req.files.map(file => `/uploads/${file.filename}`);
        
        res.status(200).json({
            message: 'Images uploaded successfully',
            imagePaths: imagePaths,
            count: req.files.length
        });
    } catch (err) {
        next(err);
    }
};

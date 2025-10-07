const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce-dev';
    await mongoose.connect(uri);
    console.log('MongoDB connected');
  } catch (err) {
    // Log the full error for better debugging, especially for server selection issues.
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

module.exports = connectDB;

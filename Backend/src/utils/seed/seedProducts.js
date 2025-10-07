require('dotenv').config();
const connectDB = require('../../config/db');
const Product = require('../../models/Product');

const sampleProducts = [
  { name: 'Nike Revolution 6', description: 'Breathable running shoes with soft foam cushioning', price: 79.99, category: 'Shoes', countInStock: 18, image: '/images/nike-revolution.jpg' },
  { name: 'Adidas Essentials Tee', description: 'Everyday cotton t‑shirt with soft feel', price: 19.99, category: 'Apparel', countInStock: 42, image: '/images/adidas-tee.jpg' },
  { name: 'iPhone 14 Case', description: 'Slim protective MagSafe compatible case', price: 24.99, category: 'Accessories', countInStock: 120, image: '/images/iphone-case.jpg' },
  { name: 'Sony WH‑CH520', description: 'Wireless on‑ear headphones with 50‑hour battery life', price: 59.99, category: 'Electronics', countInStock: 35, image: '/images/sony-ch520.jpg' }
];

const importData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    const created = await Product.insertMany(sampleProducts);
    console.log('Seeded products:', created.length);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importData();

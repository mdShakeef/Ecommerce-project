const Product = require('../models/Product');
const { getIO } = require('../socket/socketManager');

exports.getProducts = async (req, res, next) => {
  try {
    const keyword = req.query.keyword ? {
      name: { $regex: req.query.keyword, $options: 'i' }
    } : {};
    const page = Number(req.query.page) || 1;
    const pageSize = 12;
    const count = await Product.countDocuments({ ...keyword });
    const products = await Product.find({ ...keyword })
      .skip(pageSize * (page - 1))
      .limit(pageSize);
    res.json({ products, page, pages: Math.ceil(count / pageSize) });
  } catch (err) {
    next(err);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const { name, description, price, category, countInStock } = req.body;
    const product = new Product({
      name, description, price, category, countInStock, images: req.body.images || []
    });
    const created = await product.save();
    const io = getIO();
    io.emit('product_created', created);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const { name, description, price, category, countInStock, images } = req.body;
    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;
    product.category = category || product.category;
    product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;
    product.images = images || product.images;

    const updated = await product.save();
    const io = getIO();
    io.emit('product_updated', updated);
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    await Product.findByIdAndDelete(req.params.id);
    const io = getIO();
    io.emit('product_deleted', req.params.id);
    res.json({ message: 'Product removed' });
  } catch (err) {
    next(err);
  }
};

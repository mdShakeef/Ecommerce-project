const Cart = require('../models/Cart');
const Product = require('../models/Product');

// 🟢 Get Cart by User ID
const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate("items.product", "name price");
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    res.json(cart);
  } catch (err) {
    next(err);
  }
};

// 🟡 Add Product to Cart
const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [], totalPrice: 0 });
    }

    // Check product already in cart
    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }

    // Update total price
    cart.totalPrice = 0;
    cart.items.forEach(item => {
      cart.totalPrice += item.quantity * product.price;
    });

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    next(err);
  }
};

// 🔴 Remove Product from Cart
const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.body;
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter(item => item.product.toString() !== productId);

    // Recalculate total price
    cart.totalPrice = 0;
    for (let item of cart.items) {
      const product = await Product.findById(item.product);
      cart.totalPrice += item.quantity * product.price;
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    next(err);
  }
};

// 📝 Clear Cart
const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    res.status(200).json({ message: "Cart cleared" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getCart, addToCart, removeFromCart, clearCart };

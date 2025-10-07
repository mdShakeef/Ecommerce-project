const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, isAdmin: user.isAdmin },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "7d" }
  );
};

exports.adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user in the database
    const user = await User.findOne({ email });

    // Check if user exists and is an admin
    if (!user || !user.isAdmin) {
      return res.status(401).json({ message: "Invalid credentials or not an admin" });
    }

    // Check if password matches
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Return token and user info
    res.json({
      token: generateToken(user),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
    });
  } catch (err) {
    next(err);
  }
};

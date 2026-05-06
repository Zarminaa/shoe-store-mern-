import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

const generateToken = (id) => 
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });

// ----------------------
// REGISTER
// ----------------------
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: "User exists" });

  const user = await User.create({ name, email, password });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: "Invalid user data" });
  }
});

// ----------------------
// LOGIN
// ----------------------
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: "Invalid email or password" });
  }
});

// ----------------------
// GET PROFILE (POPULATED CART)
// ----------------------
router.get("/profile", protect, async (req, res) => {
  const user = await User.findById(req.user._id).populate(
    "cart.product"
  );

  res.json(user);
});

// ----------------------
// ADD TO CART
// ----------------------
router.post("/cart", protect, async (req, res) => {
  if (req.user.isAdmin)
    return res.status(403).json({ message: "Admins cannot have a cart" });

  const { product, color, size, quantity } = req.body;
  const qty = Number(quantity) || 1;

  const user = await User.findById(req.user._id);

  const existing = user.cart.find(
    (item) =>
      item.product.toString() === product &&
      item.color === color &&
      item.size === size
  );

  if (existing) {
    existing.quantity += qty;
  } else {
    user.cart.push({ product, color, size, quantity: qty });
  }

  await user.save();
  await user.populate("cart.product");

  res.json(user.cart);
});

// ----------------------
// REMOVE FROM CART
// ----------------------
router.delete("/cart/:itemId", protect, async (req, res) => {
  if (req.user.isAdmin)
    return res.status(403).json({ message: "Admins cannot have a cart" });

  const user = await User.findById(req.user._id);

  user.cart = user.cart.filter(
    (item) => item._id.toString() !== req.params.itemId
  );

  await user.save();
  await user.populate("cart.product");

  res.json(user.cart);
});

export default router;

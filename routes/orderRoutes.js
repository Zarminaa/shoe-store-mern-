import express from "express";
import Order from "../models/Order.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import Stripe from "stripe";

const router = express.Router();


// stripe will be initialized when a request comes in
const getStripe = () => new Stripe(process.env.STRIPE_SECRET_KEY);

// -----------------------------
// CREATE ORDER (COD or Stripe)
// -----------------------------
router.post("/", protect, async (req, res) => {
  try {
    const { orderItems, totalPrice, shippingAddress, paymentMethod } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    if (!shippingAddress) {
      return res.status(400).json({ message: "Shipping address missing" });
    }

    if (!["COD", "Stripe"].includes(paymentMethod)) {
      return res.status(400).json({ message: "Invalid payment method" });
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ----------------------------------------
// CREATE STRIPE PAYMENT INTENT
// ----------------------------------------
router.post("/pay/stripe", protect, async (req, res) => {
  try {
     const stripe = getStripe(); // ✅ now key is loaded
    let { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount for payment" });
    }

    amount = Math.round(amount * 100); // convert to cents

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ----------------------------------------
// MARK ORDER AS PAID
// ----------------------------------------
router.put("/:id/pay", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: "Order not found" });

    order.isPaid = true;
    order.paidAt = Date.now();

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -----------------------------
// GET MY ORDERS
// -----------------------------
router.get("/myorders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate(
      "orderItems.product"
    );
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -----------------------------
// GET ALL ORDERS (Admin)
// -----------------------------
router.get("/", protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("user", "name email")
      .populate("orderItems.product");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// -----------------------------
// UPDATE ORDER STATUS (Admin)
// -----------------------------
router.put("/:id/status", protect, admin, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Processing", "Shipped", "Delivered"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status;
    await order.save();

    res.json({ message: "Order status updated", order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

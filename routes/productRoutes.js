import express from "express";
import Product, { SIZE_CHART } from "../models/Product.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// GET product by ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error(err);
    if (err.kind === "ObjectId") {
      return res.status(400).json({ message: "Invalid product ID" });
    }
    res.status(500).json({ message: "Server Error" });
  }
});

// GET size chart
router.get("/sizes/chart", (req, res) => {
  res.json(SIZE_CHART);
});

// CREATE product (admin)
router.post("/", protect, admin, async (req, res) => {
  try {
    const { name, description, price, category, gender, colors } = req.body;

    if (!colors || colors.length === 0) {
      return res.status(400).json({ message: "Colors with images are required" });
    }

    // Validate sizes for each color
    colors.forEach(c => {
      if (!c.images || c.images.length === 0) {
        throw new Error(`Each color must have at least one image`);
      }
      c.sizes = c.sizes.filter(s => SIZE_CHART.includes(s.size));
      if (!c.sizes || c.sizes.length === 0) {
        throw new Error(`Each color must have at least one valid size`);
      }
    });

    const product = new Product({ name, description, price, category, gender, colors });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || "Server Error" });
  }
});

// UPDATE product (admin)
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const { name, description, price, category, gender, colors } = req.body;

    if (colors) {
      colors.forEach(c => {
        if (!c.images || c.images.length === 0) {
          throw new Error(`Each color must have at least one image`);
        }
        c.sizes = c.sizes.filter(s => SIZE_CHART.includes(s.size));
        if (!c.sizes || c.sizes.length === 0) {
          throw new Error(`Each color must have at least one valid size`);
        }
      });
      product.colors = colors;
    }

    if (name) product.name = name;
    if (description) product.description = description;
    if (price) product.price = price;
    if (category) product.category = category;
    if (gender) product.gender = gender;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (err) {
    console.error(err);
    if (err.kind === "ObjectId") {
      return res.status(400).json({ message: "Invalid product ID" });
    }
    res.status(500).json({ message: err.message || "Server Error" });
  }
});

// DELETE product (admin)
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    await Product.deleteOne({ _id: req.params.id });
    res.status(200).json({ message: "Product successfully deleted" });
  } catch (err) {
    console.error("Error deleting product:", err);
    if (err.kind === "ObjectId") {
      return res.status(400).json({ message: "Invalid product ID" });
    }
    res.status(500).json({ message: "Server Error while deleting product" });
  }
});

export default router;

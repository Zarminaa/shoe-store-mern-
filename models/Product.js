import mongoose from "mongoose";

// Define allowed sizes
export const SIZE_CHART = [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12];

const sizeSchema = new mongoose.Schema({
  size: { type: Number, required: true, enum: SIZE_CHART },
  quantity: { type: Number, required: true, default: 0 },
});

const colorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  images: {
    type: [String],
    required: true,
    validate: [arr => arr.length > 0, "At least one image is required"]
  },
  sizes: [sizeSchema],
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  category: { type: String },
  gender: { type: String, enum: ["Men", "Women", "Unisex"], default: "Unisex" },
  colors: [colorSchema],
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);
export default Product;

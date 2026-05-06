import { useState, useEffect } from "react";
import API from "../api/api";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [sizeChart, setSizeChart] = useState([]);
  const [form, setForm] = useState({
    _id: null, // for editing
    name: "",
    description: "",
    price: "",
    gender: "Unisex",
    colors: [],
  });

  // Color form state
  const [colorName, setColorName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [images, setImages] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [editingColorIdx, setEditingColorIdx] = useState(null);

  // Fetch products
  const fetchProducts = async () => {
    try {
      const { data } = await API.get("/products");
      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch size chart
  const fetchSizes = async () => {
    try {
      const { data } = await API.get("/products/sizes/chart");
      setSizeChart(data);
    } catch (err) {
      console.error("Error fetching size chart", err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchSizes();
  }, []);

  // Toggle size selection
  const toggleSize = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter((s) => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  // Add image for color
  const handleAddImage = () => {
    if (!imageUrl) return;
    setImages((prev) => [...prev, imageUrl]);
    setImageUrl("");
  };

  // Remove image
  const removeImage = (idx) => {
    setImages(images.filter((_, i) => i !== idx));
  };

  // Add or update color
  const handleAddColor = () => {
    if (!colorName || images.length === 0 || selectedSizes.length === 0) {
      return alert("Please fill color name, add at least one image, and select sizes.");
    }

    const newColor = {
      name: colorName,
      images: [...images],
      sizes: selectedSizes.map((s) => ({ size: s, quantity: 10 })),
    };

    let updatedColors;
    if (editingColorIdx !== null) {
      // Update existing color
      updatedColors = [...form.colors];
      updatedColors[editingColorIdx] = newColor;
    } else {
      // Add new color
      updatedColors = [...form.colors, newColor];
    }

    setForm({ ...form, colors: updatedColors });

    // Reset color form
    setColorName("");
    setImages([]);
    setSelectedSizes([]);
    setEditingColorIdx(null);
  };

  const handleEditColor = (idx) => {
    const color = form.colors[idx];
    setColorName(color.name);
    setImages([...color.images]);
    setSelectedSizes(color.sizes.map((s) => s.size));
    setEditingColorIdx(idx);
  };

  const handleRemoveColor = (idx) => {
    setForm({ ...form, colors: form.colors.filter((_, i) => i !== idx) });
  };

  // Submit product (create/update)
  const handleSubmit = async () => {
    if (!form.name || !form.price || form.colors.length === 0) {
      return alert("Please fill all required product fields.");
    }

    try {
      if (form._id) {
        await API.put(`/products/${form._id}`, form);
        alert("Product updated successfully!");
      } else {
        await API.post("/products", form);
        alert("Product created successfully!");
      }

      // Reset form
      setForm({ _id: null, name: "", description: "", price: "", gender: "Unisex", colors: [] });
      setColorName("");
      setImages([]);
      setSelectedSizes([]);
      setEditingColorIdx(null);

      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving product");
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || "Error deleting product");
    }
  };

  const handleEditProduct = (product) => {
    setForm({
      _id: product._id,
      name: product.name,
      description: product.description,
      price: product.price,
      gender: product.gender,
      colors: product.colors.map((c) => ({
        name: c.name,
        images: [...c.images],
        sizes: c.sizes,
      })),
    });
    setColorName("");
    setImages([]);
    setSelectedSizes([]);
    setEditingColorIdx(null);
  };

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      {/* Product Form */}
      <div className="create-product">
        <h3>{form._id ? "Update Product" : "Create Product"}</h3>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <select
          value={form.gender}
          onChange={(e) => setForm({ ...form, gender: e.target.value })}
        >
          <option>Unisex</option>
          <option>Men</option>
          <option>Women</option>
        </select>

        {/* Color Form */}
        <h4>{editingColorIdx !== null ? "Edit Color" : "Add Color"}</h4>
        <input
          placeholder="Color Name"
          value={colorName}
          onChange={(e) => setColorName(e.target.value)}
        />
        <input
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <button type="button" onClick={handleAddImage}>Add Image</button>

        {/* Preview Images */}
        <div className="color-images-wrapper">
          {images.map((img, idx) => (
            <div key={idx} className="color-image-item">
              <img src={img} alt={`Color ${idx}`} />
              <span className="remove-image" onClick={() => removeImage(idx)}>×</span>
            </div>
          ))}
        </div>

        <h5>Select Sizes:</h5>
        <div className="size-chart">
          {sizeChart.map((s) => (
            <button
              key={s}
              type="button"
              className={selectedSizes.includes(s) ? "selected" : ""}
              onClick={() => toggleSize(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <button onClick={handleAddColor}>{editingColorIdx !== null ? "Update Color" : "Add Color"}</button>

        {/* Colors List */}
        <div className="color-list">
          <strong>Colors added:</strong>
          <ul>
            {form.colors.map((c, idx) => (
              <li key={idx}>
                {c.name} - Sizes: {c.sizes.map(s => s.size).join(", ")}
                <button onClick={() => handleEditColor(idx)}>Edit</button>
                <button onClick={() => handleRemoveColor(idx)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>

        <button onClick={handleSubmit}>{form._id ? "Update Product" : "Create Product"}</button>
      </div>

      {/* All Products */}
      <div className="product-list">
        <h3>All Products</h3>
        {products.map((p) => (
          <div key={p._id} className="product-item">
            <h4>{p.name} - ${p.price}</h4>
            <p>{p.description}</p>

            <div className="color-images-wrapper">
              {p.colors.map((c, idx) =>
                c.images.map((img, i) => (
                  <div key={`${idx}-${i}`} className="color-image-item">
                    <img src={img} alt={c.name} />
                  </div>
                ))
              )}
            </div>

            <div className="admin-actions">
              <button onClick={() => handleEditProduct(p)}>Edit</button>
              <button onClick={() => handleDeleteProduct(p._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

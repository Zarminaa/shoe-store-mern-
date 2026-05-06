import { useState, useEffect } from "react";
import API from "../api/api";
import ProductCard from "../components/ProductCard";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await API.get("/products");
      setProducts(data);
      setFilteredProducts(data);
    };
    fetchProducts();
  }, []);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.gender === category));
    }
  };

  return (
    <div className="home-container">

      <div className="hero">
        <div className="hero-content">
          <h1>Welcome to SwiftShoes!</h1>
          <p>Explore the latest collection of running, casual, and formal shoes.</p>
          <button onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}>
            Shop Now
          </button>
        </div>
      </div>

      <h2 className="home-title">Our Products</h2>

      {/* ===== Category Chips ===== */}
      <div className="category-chips">
        {["All", "Men", "Women", "Unisex"].map((cat) => (
          <div
            key={cat}
            className={`chip ${selectedCategory === cat ? "selected" : ""}`}
            onClick={() => handleCategorySelect(cat)}
          >
            {cat}
          </div>
        ))}
      </div>

      <div className="product-grid">
        {filteredProducts.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>

      <section className="about">
        <h2>About Us</h2>
        <p>
          SwiftShoes is your go-to place for high-quality shoes for men, women, and unisex styles. 
          We focus on comfort, style, and durability.
        </p>
      </section>

      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial">
            <p>"Amazing quality and fast delivery!"</p>
            <strong>- John D.</strong>
          </div>
          <div className="testimonial">
            <p>"My favorite online shoe store now!"</p>
            <strong>- Sarah K.</strong>
          </div>
          <div className="testimonial">
            <p>"Great variety and very stylish."</p>
            <strong>- Alex P.</strong>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 SwiftShoes. All rights reserved.</p>
      </footer>
    </div>
  );
}

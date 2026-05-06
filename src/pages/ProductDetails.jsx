import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data);
      setSelectedColor(data.colors[0]);
      setSelectedImage(data.colors[0]?.images[0]);
      setSelectedSize(data.colors[0]?.sizes[0]?.size);
    };
    fetchProduct();
  }, [id]);

  const user = JSON.parse(localStorage.getItem("userInfo"));

const addToCart = async () => {
  if (!user) {
    // Redirect guest to login
    navigate("/login");
    return;
  }

  try {
    await API.post("/users/cart", {
      product: product._id,
      color: selectedColor.name,
      size: selectedSize,
      quantity,
    });

    alert("Added to cart!"); // optional toast instead of instant redirect
    // navigate("/cart"); // optional, only if you want instant redirect
  } catch (err) {
    alert(err.response?.data?.message || "Error adding to cart");
  }
};


  if (!product) return <div>Loading...</div>;

  return (
    <div className="product-details-container">
      {/* Images Section */}
      <div className="product-images">
        <img 
          src={selectedImage || "/placeholder.jpg"} 
          alt={product.name} 
          className="main-image" 
        />
        <div className="thumbnail-list">
          {selectedColor?.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${selectedColor.name} ${idx}`}
              className={selectedImage === img ? "selected-thumbnail" : ""}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="product-info">
        <h2>{product.name}</h2>
        <p className="description">{product.description}</p>
        <p className="price">${product.price}</p>

        {/* Color selection */}
        <div className="option-group">
          <h4>Color:</h4>
          <div className="color-buttons">
            {product.colors.map((c) => (
              <button
                key={c.name}
                className={selectedColor.name === c.name ? "selected" : ""}
                onClick={() => {
                  setSelectedColor(c);
                  setSelectedImage(c.images[0]);
                  setSelectedSize(c.sizes[0]?.size);
                }}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Size selection */}
        <div className="option-group">
          <h4>Size:</h4>
          <div className="size-buttons">
            {selectedColor?.sizes.map((s) => (
              <button
                key={s.size}
                className={selectedSize === s.size ? "selected" : ""}
                onClick={() => setSelectedSize(s.size)}
              >
                {s.size} 
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="option-group">
          <h4>Quantity:</h4>
          <input
            type="number"
            min="1"
            max="10"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
        </div>

        <button className="add-to-cart" onClick={addToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

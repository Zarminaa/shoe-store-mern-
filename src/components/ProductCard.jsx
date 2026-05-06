import { Link } from "react-router-dom";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  // Use first image of the first color, fallback if no images
  const mainImage = product?.colors?.[0]?.images?.[0] || "/placeholder.jpg";

  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <img 
        src={mainImage} 
        alt={product?.name || "Product"} 
      />
      <div className="product-card-content">
        <h4>{product.name}</h4>
        <p>${product.price}</p>
      </div>
    </Link>
  );
}

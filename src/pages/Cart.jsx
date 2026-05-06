import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import CartItem from "../components/CartItem";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // Fetch cart from backend
  const fetchCart = async () => {
    try {
      const { data } = await API.get("/users/profile");
      setCart(data.cart);
    } catch (err) {
      alert("Error fetching cart");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (itemId) => {
    try {
      await API.delete(`/users/cart/${itemId}`);
      fetchCart();
    } catch {
      alert("Error removing item");
    }
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.quantity * item.product.price,
    0
  );

  const handleCheckout = () => {
    // Save cart in localStorage so Checkout can read it
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/checkout");
  };

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <CartItem key={item._id} item={item} removeItem={removeItem} />
          ))}
          <h3>Total: ${totalPrice}</h3>
          <button
            onClick={handleCheckout}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              fontSize: "16px",
              background: "#8b5e3c",
              color: "#fff",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

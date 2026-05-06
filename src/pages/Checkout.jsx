import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import StripePayment from "./StripePayment";

export default function CheckoutPage() {
  const [cart, setCart] = useState([]);
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchCart() {
      try {
        const { data } = await API.get("/users/profile");
        setCart(data.cart);
      } catch (err) {
        alert("Error fetching cart");
      }
    }
    fetchCart();
  }, []);

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.quantity * item.product.price,
    0
  );

  const orderData = {
    orderItems: cart.map((item) => ({
      product: item.product._id,
      color: item.color,
      size: item.size,
      quantity: item.quantity,
      price: item.product.price,
    })),
    shippingAddress: { fullName, address, city, phone },
    totalPrice,
    paymentMethod,
  };

  const placeOrderCOD = async () => {
    if (!fullName || !address || !city || !phone) {
      alert("Please fill all shipping details");
      return;
    }

    try {
      const { data } = await API.post("/orders", orderData);
      localStorage.removeItem("cart");
      navigate(`/order-success/${data._id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Error placing order");
    }
  };

  const handlePaymentSuccess = (orderId) => {
    localStorage.removeItem("cart");
    navigate(`/order-success/${orderId}`);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2>Checkout</h2>

      <h3>Shipping Address</h3>
      <input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
      />
      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
      />
      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
      />
      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ width: "100%", marginBottom: "20px", padding: "8px" }}
      />

      <h3>Payment Method</h3>
      <label>
        <input
          type="radio"
          value="COD"
          checked={paymentMethod === "COD"}
          onChange={() => setPaymentMethod("COD")}
        />
        Cash on Delivery
      </label>
      <br />
      <label>
        <input
          type="radio"
          value="Stripe"
          checked={paymentMethod === "Stripe"}
          onChange={() => setPaymentMethod("Stripe")}
        />
        Pay with Card
      </label>

      <h3 style={{ marginTop: "20px" }}>Order Summary</h3>
      <ul>
        {cart.map((item) => (
          <li key={item._id}>
            {item.product.name} - {item.quantity} x ${item.product.price}
          </li>
        ))}
      </ul>
      <h3>Total: ${totalPrice.toFixed(2)}</h3>

      {paymentMethod === "COD" ? (
        <button
          onClick={placeOrderCOD}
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
          Place Order
        </button>
      ) : (
        <StripePayment
          totalPrice={totalPrice}
          orderData={orderData}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import { useStripe, useElements, CardElement, Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import API from "../api/api";

// Stripe publishable key
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function PaymentForm({ totalPrice, orderData, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [clientSecret, setClientSecret] = useState(null);
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function createOrderAndPayment() {
      try {
        // 1️⃣ Create order in DB first, mark isPaid false
        const { data: order } = await API.post("/orders", { ...orderData, paymentMethod: "Stripe" });
        setOrderId(order._id);

        // 2️⃣ Create Stripe PaymentIntent for this order
        const { data } = await API.post("/orders/pay/stripe", { amount: totalPrice });
        setClientSecret(data.clientSecret);
      } catch (err) {
        console.error("Failed to initialize payment:", err.response?.data || err);
        alert("Failed to initialize payment.");
      }
    }

    if (totalPrice > 0) {
      createOrderAndPayment();
    }
  }, [totalPrice]);

  const handlePayment = async () => {
    if (!stripe || !elements || !clientSecret) return;

    setLoading(true);
    const card = elements.getElement(CardElement);
    if (!card) return;

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: { card },
    });

    if (error) {
      alert(error.message);
      setLoading(false);
    } else if (paymentIntent.status === "succeeded") {
      try {
        // 3️⃣ Mark the order as paid in DB
        await API.put(`/orders/${orderId}/pay`);
        onSuccess(orderId);
      } catch (err) {
        console.error(err);
        alert("Payment succeeded but failed to update order as paid.");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2 style={{ marginBottom: "20px" }}>Pay with Card</h2>
      <CardElement
        options={{
          style: {
            base: { fontSize: "16px", color: "#424770", "::placeholder": { color: "#aab7c4" } },
            invalid: { color: "#9e2146" },
          },
        }}
      />
      <button
        onClick={handlePayment}
        disabled={loading || !stripe || !elements}
        style={{
          marginTop: "20px",
          width: "100%",
          padding: "10px",
          fontSize: "16px",
          backgroundColor: "#6772e5",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
}

export default function StripePayment(props) {
  return (
    <Elements stripe={stripePromise}>
      <PaymentForm {...props} />
    </Elements>
  );
}

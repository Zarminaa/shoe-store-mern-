import { Link, useParams } from "react-router-dom";

export default function OrderSuccess() {
  const { id } = useParams();

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>🎉 Order Placed Successfully!</h2>
      <p>Your order ID: <strong>{id}</strong></p>

      <Link to="/my-orders">
        <button style={{ marginTop: "20px" }}>View My Orders</button>
      </Link>
    </div>
  );
}

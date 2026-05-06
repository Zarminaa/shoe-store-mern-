import { useEffect, useState } from "react";
import API from "../api/api";

export default function OrdersReceived() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const { data } = await API.get("/orders"); // admin route
        setOrders(data);
      } catch (err) {
        alert("Failed to fetch orders.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const { data } = await API.put(`/orders/${orderId}/status`, { status: newStatus });
      // update local state
      setOrders((prev) =>
        prev.map((order) => (order._id === orderId ? { ...order, status: data.order.status } : order))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update order status.");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading orders...</p>;
  if (orders.length === 0) return <p style={{ textAlign: "center" }}>No orders received yet.</p>;

  return (
    <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#5C4033" }}>Orders Received</h2>

      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        backgroundColor: "#f7f1e3",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <thead style={{ backgroundColor: "#8b5e3c", color: "#fff" }}>
          <tr>
            <th style={{ padding: "10px" }}>Order ID</th>
            <th style={{ padding: "10px" }}>Customer</th>
            <th style={{ padding: "10px" }}>Total</th>
            <th style={{ padding: "10px" }}>Payment</th>
            <th style={{ padding: "10px" }}>Status</th>
            <th style={{ padding: "10px" }}>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id} style={{ borderBottom: "1px solid #ccc" }}>
              <td style={{ padding: "10px", fontWeight: "bold" }}>{order._id}</td>
              <td style={{ padding: "10px" }}>
                {order.user?.name} <br /> <small>{order.user?.email}</small>
              </td>
              <td style={{ padding: "10px" }}>${order.totalPrice.toFixed(2)}</td>
              <td style={{ padding: "10px" }}>{order.isPaid ? "Paid" : "Pending"}</td>
              <td style={{ padding: "10px" }}>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  style={{ padding: "5px", borderRadius: "4px", border: "1px solid #8b5e3c" }}
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </td>
              <td style={{ padding: "10px" }}>{new Date(order.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

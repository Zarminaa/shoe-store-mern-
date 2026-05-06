import { useEffect, useState } from "react";
import API from "../api/api";
import "./MyOrders.css"; // import the CSS

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const { data } = await API.get("/orders/myorders"); // backend route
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

  if (loading) return <p>Loading orders...</p>;
  if (orders.length === 0) return <p>No orders placed yet.</p>;

  return (
    <div className="myorders-container">
      <h2>My Orders</h2>

      <table className="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Total</th>
            <th>Status</th>
            <th>Paid</th>
            <th>Date</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td data-label="Order ID">{order._id}</td>
              <td data-label="Total">${order.totalPrice}</td>
              <td data-label="Status">{order.status}</td>
              <td data-label="Paid">{order.isPaid ? "Yes" : "No"}</td>
              <td data-label="Date">{new Date(order.createdAt).toLocaleDateString()}</td>
              <td data-label="Details">
                <button
                  className="details-btn"
                  onClick={() => setSelectedOrder(order)}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for order details */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Order Details</h3>
            <ul>
              {selectedOrder.orderItems.map((item) => (
                <li key={item._id}>
                  {item.product.name} - {item.quantity} x ${item.product.price} 
                  {item.color && ` | Color: ${item.color}`} 
                  {item.size && ` | Size: ${item.size}`}
                </li>
              ))}
            </ul>
            <h4>Total: ${selectedOrder.totalPrice}</h4>
            <button className="close-btn" onClick={() => setSelectedOrder(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

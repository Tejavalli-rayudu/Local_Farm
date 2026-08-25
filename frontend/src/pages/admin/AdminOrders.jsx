import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminOrders.css";
function AdminOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:3000/api/admin/orders"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load orders"
        );
      }

      setOrders(data);
    } catch (err) {
      console.error("Orders error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/admin/orders/${id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update status"
        );
      }

      setOrders((previous) =>
        previous.map((order) =>
          order.id === id
            ? { ...order, status }
            : order
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="admin-orders">
      <div className="orders-header">
        <div>
          <h1>Manage Orders 📦</h1>
          <p>View and manage customer orders.</p>
        </div>

        <div className="order-count">
          {orders.length} Orders
        </div>
      </div>

      <button
        className="view-order-btn"
        onClick={loadOrders}
        disabled={loading}
      >
        {loading ? "Loading..." : "Load Orders"}
      </button>

      {error && (
        <div className="orders-error">
          {error}
        </div>
      )}

      {!loading && orders.length === 0 && !error && (
        <div className="empty-orders">
          Click "Load Orders" to view customer orders.
        </div>
      )}

      {orders.length > 0 && (
        <div className="orders-card">
          <div className="orders-table-wrapper">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Address</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>#{order.id}</strong>
                    </td>

                    <td>
                      <strong>
                        {order.customer_name ||
                          `Customer ${order.customer_id}`}
                      </strong>

                      <small>
                        {order.customer_email || ""}
                      </small>
                    </td>

                    <td>
                      ₹
                      {Number(
                        order.total_amount
                      ).toFixed(2)}
                    </td>

                    <td>
                      {order.delivery_address}
                    </td>

                    <td>
                      <select
                        value={order.status}
                        onChange={(event) =>
                          updateStatus(
                            order.id,
                            event.target.value
                          )
                        }
                      >
                        <option value="Pending">
                          Pending
                        </option>
                        <option value="Confirmed">
                          Confirmed
                        </option>
                        <option value="Processing">
                          Processing
                        </option>
                        <option value="Shipped">
                          Shipped
                        </option>
                        <option value="Delivered">
                          Delivered
                        </option>
                        <option value="Cancelled">
                          Cancelled
                        </option>
                      </select>
                    </td>

                    <td>
                      {new Date(
                        order.created_at
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      <button
                        className="view-order-btn"
                        onClick={() =>
                          navigate(
                            `/admin/orders/${order.id}`
                          )
                        }
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
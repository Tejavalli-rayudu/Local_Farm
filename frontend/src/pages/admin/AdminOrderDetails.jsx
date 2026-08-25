import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Admin.css";

const API_URL = "http://localhost:3000/api";

function AdminOrderDetails() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const response = await fetch(
  `${API_URL}/admin/orders/${orderId}`
);

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load order"
          );
        }

        setItems(data);
        setStatus(data[0].status);
      } catch (err) {
        console.error("Order details error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [orderId]);

  const updateStatus = async () => {
  try {
    setUpdating(true);

    const response = await fetch(
      `${API_URL}/admin/orders/${orderId}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to update status"
      );
    }

    alert("Order status updated successfully!");

  } catch (err) {
    console.error("Status update error:", err);
    alert(err.message);

  } finally {
    setUpdating(false);
  }
};
  if (loading) {
    return (
      <div className="admin-order-details">
        <div className="details-message">
          Loading order...
        </div>
      </div>
    );
  }

  if (error || items.length === 0) {
    return (
      <div className="admin-order-details">
        <div className="details-error">
          {error || "Order not found"}
        </div>

        <button
          onClick={() => navigate("/admin/orders")}
        >
          Back to Orders
        </button>
      </div>
    );
  }

  const order = items[0];

  return (
    <div className="admin-order-details">

      <div className="details-header">

        <div>
          <button
            className="back-btn"
            onClick={() => navigate("/admin/orders")}
          >
            ← Back to Orders
          </button>

          <h1>
            Order #{order.order_id}
          </h1>

          <p>
            Complete order and farmer details
          </p>
        </div>

        <div className="status-section">

          <label>
            Order Status
          </label>

          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value)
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

          <button
            onClick={updateStatus}
            disabled={updating}
          >
            {updating
              ? "Updating..."
              : "Update Status"}
          </button>

        </div>

      </div>

      <div className="details-grid">

        {/* CUSTOMER */}

        <div className="details-card">

          <h2>Customer 👤</h2>

          <div className="detail-item">
            <span>Name</span>
            <strong>
              {order.customer_name}
            </strong>
          </div>

          <div className="detail-item">
            <span>Email</span>
            <strong>
              {order.customer_email}
            </strong>
          </div>

          <div className="detail-item">
            <span>Delivery Address</span>
            <strong>
              {order.delivery_address}
            </strong>
          </div>

        </div>

        {/* ORDER */}

        <div className="details-card">

          <h2>Order Information 📦</h2>

          <div className="detail-item">
            <span>Order ID</span>
            <strong>
              #{order.order_id}
            </strong>
          </div>

          <div className="detail-item">
            <span>Date</span>
            <strong>
              {new Date(
                order.created_at
              ).toLocaleDateString()}
            </strong>
          </div>

          <div className="detail-item">
            <span>Total</span>
            <strong className="total-price">
              ₹
              {Number(
                order.total_amount
              ).toFixed(2)}
            </strong>
          </div>

        </div>

      </div>

      {/* PRODUCTS */}

      <div className="products-details-card">

        <h2>
          Ordered Products 🌱
        </h2>

        <div className="product-details-list">

          {items.map((item) => (

            <div
              className="ordered-product"
              key={item.product_id}
            >

              <div className="product-icon">
                🥕
              </div>

              <div className="product-info">

                <h3>
                  {item.product_name}
                </h3>

                <p>
                  Quantity: {item.quantity}
                </p>

                <p>
                  Price: ₹
                  {Number(
                    item.price
                  ).toFixed(2)}
                </p>

              </div>

              <div className="farmer-info">

                <span>
                  Farmer
                </span>

                <strong>
                  {item.farmer_name ||
                    "Farmer not assigned"}
                </strong>

              </div>

              <div className="item-total">

                ₹
                {(
                  Number(item.price) *
                  Number(item.quantity)
                ).toFixed(2)}

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default AdminOrderDetails;
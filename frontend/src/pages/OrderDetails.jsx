import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./OrderDetails.css";

const API_URL = "http://localhost:3000/api";

function OrderDetails() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = (() => {
    try {
      return JSON.parse(
        localStorage.getItem("user") || "null"
      );
    } catch {
      return null;
    }
  })();

  useEffect(() => {
    if (!user?.id || !orderId) {
      return;
    }

    const loadOrder = async () => {
      try {
        setError("");

        const response = await fetch(
          `${API_URL}/orders/${orderId}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load order"
          );
        }

        setOrder(data);
      } catch (err) {
        console.error("Order details error:", err);

        setError(
          err.message || "Failed to load order details"
        );
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [user?.id, orderId]);

  /* NOT LOGGED IN */

  if (!user) {
    return (
      <div className="order-details-page">
        <div className="order-message">
          <div className="order-message-icon">
            🔐
          </div>

          <h2>Please login first</h2>

          <p>
            Login to your LocalFarm account to view
            your order details.
          </p>

          <button
            className="order-primary-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  /* INVALID ORDER ID */

  if (!orderId) {
    return (
      <div className="order-details-page">
        <div className="order-message">
          <div className="order-message-icon">
            ⚠️
          </div>

          <h2>Invalid Order</h2>

          <p>
            No order ID was provided.
          </p>

          <button
            className="order-primary-btn"
            onClick={() => navigate("/orders")}
          >
            Back to My Orders
          </button>
        </div>
      </div>
    );
  }

  /* LOADING */

  if (loading) {
    return (
      <div className="order-details-page">
        <div className="order-message">
          <div className="loading-spinner"></div>

          <h2>Loading order...</h2>

          <p>
            Please wait while we fetch your order details.
          </p>
        </div>
      </div>
    );
  }

  /* ERROR */

  if (error || !order) {
    return (
      <div className="order-details-page">
        <div className="order-message">
          <div className="order-message-icon">
            ⚠️
          </div>

          <h2>Order not found</h2>

          <p>
            {error ||
              "We couldn't find the requested order."}
          </p>

          <button
            className="order-primary-btn"
            onClick={() => navigate("/orders")}
          >
            Back to My Orders
          </button>
        </div>
      </div>
    );
  }

  const status = String(
    order.status || "Pending"
  );

  const statusClass = status
    .toLowerCase()
    .replace(/\s+/g, "-");

  const orderItems =
    order.items ||
    order.order_items ||
    [];

  return (
    <div className="order-details-page">

      <div className="order-details-container">

        {/* BACK */}

        <button
          className="back-orders-btn"
          onClick={() => navigate("/orders")}
        >
          ← Back to My Orders
        </button>

        {/* HEADER */}

        <div className="order-details-header">

          <div>
            <span className="order-details-label">
              LOCALFARM ORDER
            </span>

            <h1>
              Order #{order.id}
            </h1>

            <p>
              Thank you for shopping with LocalFarm.
            </p>
          </div>

          <span
            className={`details-status ${statusClass}`}
          >
            {status}
          </span>

        </div>

        {/* SUMMARY */}

        <div className="order-summary-card">

          <div className="summary-item">
            <span>Order Date</span>

            <strong>
              {order.created_at
                ? new Date(
                    order.created_at
                  ).toLocaleDateString()
                : "N/A"}
            </strong>
          </div>

          <div className="summary-item">
            <span>Order ID</span>

            <strong>
              #{order.id}
            </strong>
          </div>

          <div className="summary-item">
            <span>Total Amount</span>

            <strong className="summary-total">
              ₹
              {Number(
                order.total_amount || 0
              ).toFixed(2)}
            </strong>
          </div>

        </div>

        {/* ITEMS */}

        <div className="details-section">

          <div className="details-section-title">
            <h2>Order Items</h2>

            <span>
              {orderItems.length} item
              {orderItems.length !== 1
                ? "s"
                : ""}
            </span>
          </div>

          {orderItems.length > 0 ? (
            <div className="order-items">

              {orderItems.map((item, index) => {

                const quantity =
                  Number(item.quantity || 1);

                const price =
                  Number(
                    item.price ||
                    item.unit_price ||
                    0
                  );

                return (
                  <div
                    className="order-item"
                    key={
                      item.id ||
                      item.product_id ||
                      index
                    }
                  >

                    <div className="item-icon">
                      🌱
                    </div>

                    <div className="item-details">
                      <h3>
                        {item.name ||
                          item.product_name ||
                          "Product"}
                      </h3>

                      <p>
                        ₹{price.toFixed(2)} ×{" "}
                        {quantity}
                      </p>
                    </div>

                    <strong className="item-total">
                      ₹
                      {(price * quantity).toFixed(
                        2
                      )}
                    </strong>

                  </div>
                );
              })}

            </div>
          ) : (
            <div className="no-items">
              No product details available.
            </div>
          )}

        </div>

        {/* DELIVERY */}

        <div className="details-section">

          <div className="details-section-title">
            <h2>
              Delivery Information
            </h2>
          </div>

          <div className="delivery-card">

            <div className="delivery-icon">
              📍
            </div>

            <div>
              <span>
                Delivery Address
              </span>

              <p>
                {order.delivery_address ||
                  "Address not available"}
              </p>
            </div>

          </div>

        </div>

        {/* TOTAL */}

        <div className="final-total-card">

          <span>
            Total Amount
          </span>

          <strong>
            ₹
            {Number(
              order.total_amount || 0
            ).toFixed(2)}
          </strong>

        </div>

        {/* ACTIONS */}

        <div className="order-actions">

          <button
            className="secondary-order-btn"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>

          <button
            className="order-primary-btn"
            onClick={() => navigate("/orders")}
          >
            Back to My Orders
          </button>

        </div>

      </div>
    </div>
  );
}

export default OrderDetails;
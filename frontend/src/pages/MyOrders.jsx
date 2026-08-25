import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyOrders.css";

const API_URL = "http://localhost:3000/api";

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  let user = null;

  try {
    user = JSON.parse(
      localStorage.getItem("user") || "null"
    );
  } catch {
    user = null;
  }

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    const loadOrders = async () => {
      try {
        setError("");

        const response = await fetch(
          `${API_URL}/orders/customer/${user.id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load orders"
          );
        }

        setOrders(
          Array.isArray(data) ? data : []
        );
      } catch (err) {
        console.error("Orders error:", err);

        setError(
          err.message || "Failed to load orders"
        );
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [user?.id]);

  /* =========================
     NOT LOGGED IN
  ========================= */

  if (!user) {
    return (
      <div className="my-orders-page">
        <div className="orders-message">
          <div className="orders-message-icon">
            🔐
          </div>

          <h2>Please login to view your orders</h2>

          <p>
            Login to your LocalFarm account to view
            your order history.
          </p>

          <button
            className="orders-primary-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <div className="my-orders-page">
        <div className="orders-message">
          <div className="loading-spinner"></div>

          <h2>Loading your orders...</h2>

          <p>
            Please wait while we fetch your orders.
          </p>
        </div>
      </div>
    );
  }

  /* =========================
     ERROR
  ========================= */

  if (error) {
    return (
      <div className="my-orders-page">
        <div className="orders-message error-message">
          <div className="orders-message-icon">
            ⚠️
          </div>

          <h2>Unable to load orders</h2>

          <p>{error}</p>

          <button
            className="orders-primary-btn"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  /* =========================
     MAIN PAGE
  ========================= */

  return (
    <div className="my-orders-page">
      <div className="orders-container">

        {/* HEADER */}

        <div className="orders-header">
          <div>
            <span className="orders-small-title">
              LOCALFARM
            </span>

            <h1>My Orders 📦</h1>

            <p>
              View your LocalFarm orders and their
              current status.
            </p>
          </div>

          <button
            className="shop-orders-btn"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </div>

        {/* EMPTY ORDERS */}

        {orders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-orders-icon">
              📦
            </div>

            <h2>No Orders Yet</h2>

            <p>
              You haven't placed any orders yet.
              Start shopping from LocalFarm and
              your orders will appear here.
            </p>

            <button
              className="orders-primary-btn"
              onClick={() => navigate("/products")}
            >
              Shop Products
            </button>
          </div>
        ) : (

          /* ORDERS LIST */

          <div className="orders-list">
            {orders.map((order) => {
              const status = String(
                order.status || "Pending"
              );

              const statusClass = status
                .toLowerCase()
                .replace(/\s+/g, "-");

              const total = Number(
                order.total_amount || 0
              );

              return (
                <div
                  className="order-card"
                  key={order.id}
                >

                  {/* HEADER */}

                  <div className="order-card-header">
                    <div>
                      <span className="order-label">
                        ORDER ID
                      </span>

                      <h2>
                        #{order.id}
                      </h2>
                    </div>

                    <span
                      className={`order-status ${statusClass}`}
                    >
                      {status}
                    </span>
                  </div>

                  {/* INFORMATION */}

                  <div className="order-info">

                    <div className="order-info-item">
                      <span>
                        Order Date
                      </span>

                      <strong>
                        {order.created_at
                          ? new Date(
                              order.created_at
                            ).toLocaleDateString()
                          : "N/A"}
                      </strong>
                    </div>

                    <div className="order-info-item">
                      <span>
                        Total Amount
                      </span>

                      <strong className="order-price">
                        ₹{total.toFixed(2)}
                      </strong>
                    </div>

                    <div className="order-info-item address-item">
                      <span>
                        Delivery Address
                      </span>

                      <strong>
                        {order.delivery_address ||
                          "Not provided"}
                      </strong>
                    </div>

                  </div>

                  {/* FOOTER */}

                  <div className="order-card-footer">
                    <span>
                      Order #{order.id}
                    </span>

                    <button
                      className="view-order-btn"
                      onClick={() =>
                        navigate(
                          `/orders/${order.id}`
                        )
                      }
                    >
                      View Order →
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}

export default MyOrders;
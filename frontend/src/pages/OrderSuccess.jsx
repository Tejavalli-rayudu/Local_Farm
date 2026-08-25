import { useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

function OrderSuccess() {
  const navigate = useNavigate();

  const order = (() => {
    try {
      return JSON.parse(
        localStorage.getItem("lastOrder") || "null"
      );
    } catch {
      return null;
    }
  })();

  const orderId = order?.order_id;
  const totalAmount = Number(
    order?.total_amount || 0
  );

  return (
    <div className="order-success-page">
      <div className="success-card">

        {/* SUCCESS ICON */}
        <div className="success-icon">
          ✓
        </div>

        {/* LABEL */}
        <span className="success-label">
          LOCALFARM
        </span>

        {/* TITLE */}
        <h1>
          Order Placed Successfully! 🎉
        </h1>

        <p className="success-message">
          Thank you for shopping with LocalFarm.
          Your order has been successfully placed.
        </p>

        {/* ORDER DETAILS */}

        {order ? (
          <div className="success-order-details">

            <div className="success-order-info">
              <span>
                Order ID
              </span>

              <strong>
                #{orderId || "N/A"}
              </strong>
            </div>

            <div className="success-divider"></div>

            <div className="success-order-info">
              <span>
                Total Amount
              </span>

              <strong className="success-total">
                ₹{totalAmount.toFixed(2)}
              </strong>
            </div>

          </div>
        ) : (
          <div className="success-no-order">
            <span>✓</span>

            <p>
              Your order was placed successfully.
            </p>
          </div>
        )}

        {/* ACTIONS */}

        <div className="success-actions">

          <button
            className="success-primary-btn"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/orders")}
          >
            View My Orders
          </button>

        </div>

      </div>
    </div>
  );
}

export default OrderSuccess;
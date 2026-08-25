import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const API_URL = "http://localhost:3000/api";

function Checkout() {
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  // Safely load cart
  const getCart = () => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      return Array.isArray(savedCart) ? savedCart : [];
    } catch (error) {
      console.error("Invalid cart data:", error);
      return [];
    }
  };

  const cart = getCart();

  /*
    IMPORTANT:

    item.quantity     = available stock
    item.cartQuantity = quantity customer added

    Example:
    Stock = 47
    Added = 1

    We use cartQuantity for checkout.
  */

  const subtotal = cart.reduce((sum, item) => {
    const price = Number(item.price || 0);
    const quantity = Number(item.cartQuantity || 1);

    return sum + price * quantity;
  }, 0);

  const deliveryFee = subtotal > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;

  const placeOrder = async (event) => {
    event.preventDefault();

    if (!address.trim()) {
      alert("Please enter delivery address.");
      return;
    }

    let user;

    try {
      user = JSON.parse(
        localStorage.getItem("user") || "null"
      );
    } catch (error) {
      console.error("Invalid user data:", error);
      user = null;
    }

    if (!user || !user.id) {
      alert("Please login as a customer.");
      navigate("/login");
      return;
    }

    if (user.role === "admin") {
      alert("Admin accounts cannot place orders.");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty.");
      navigate("/products");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/orders`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            customer_id: user.id,

            delivery_address: address.trim(),

            items: cart.map((item) => ({
              product_id: item.id,

              // IMPORTANT:
              // Send cart quantity, NOT stock quantity
              quantity: Number(
                item.cartQuantity || 1
              ),
            })),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to place order"
        );
      }

      // Clear cart after successful order
      localStorage.removeItem("cart");

      // Save order information
      localStorage.setItem(
        "lastOrder",
        JSON.stringify(data)
      );

      navigate("/order-success");

    } catch (error) {
      console.error(
        "Place order error:",
        error
      );

      alert(
        error.message ||
          "Failed to place order."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">

      {/* =========================
          HEADER
      ========================= */}

      <div className="checkout-header">
        <div>
          <span className="checkout-label">
            LOCAL FARM
          </span>

          <h1>Checkout 🛒</h1>

          <p>
            Complete your LocalFarm order.
          </p>
        </div>

        <button
          className="back-cart-btn"
          onClick={() => navigate("/cart")}
          type="button"
        >
          ← Back to Cart
        </button>
      </div>

      {/* =========================
          CHECKOUT LAYOUT
      ========================= */}

      <div className="checkout-layout">

        {/* =========================
            DELIVERY FORM
        ========================= */}

        <form
          className="checkout-form"
          onSubmit={placeOrder}
        >
          <h2>Delivery Details</h2>

          <div className="form-group">
            <label htmlFor="address">
              Delivery Address
            </label>

            <textarea
              id="address"
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              placeholder="Enter complete delivery address"
              rows="5"
              required
            />
          </div>

          <button
            className="place-order-btn"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Placing Order..."
              : "Place Order"}
          </button>
        </form>

        {/* =========================
            ORDER SUMMARY
        ========================= */}

        <div className="checkout-summary">

          <h2>Order Summary</h2>

          <div className="checkout-items">

            {cart.map((item) => {
              const quantity = Number(
                item.cartQuantity || 1
              );

              const price = Number(
                item.price || 0
              );

              const itemTotal =
                price * quantity;

              return (
                <div
                  className="checkout-item"
                  key={item.id}
                >
                  <div className="checkout-item-info">
                    <span className="checkout-item-name">
                      {item.name}
                    </span>

                    <span className="checkout-item-quantity">
                      × {quantity}
                    </span>
                  </div>

                  <strong>
                    ₹{itemTotal.toFixed(2)}
                  </strong>
                </div>
              );
            })}

          </div>

          {/* Subtotal */}
          <div className="summary-line">
            <span>Subtotal</span>

            <strong>
              ₹{subtotal.toFixed(2)}
            </strong>
          </div>

          {/* Delivery */}
          <div className="summary-line">
            <span>Delivery</span>

            <strong>
              ₹{deliveryFee.toFixed(2)}
            </strong>
          </div>

          <div className="summary-divider"></div>

          {/* Total */}
          <div className="summary-total">
            <span>Total</span>

            <strong>
              ₹{total.toFixed(2)}
            </strong>
          </div>

          <div className="secure-checkout">
            🔒 Secure checkout
          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;
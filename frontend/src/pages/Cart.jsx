import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const API_URL = "http://localhost:3000";

function Cart() {
  const navigate = useNavigate();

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

  const [cartItems, setCartItems] = useState(getCart);

  const updateCart = (items) => {
    setCartItems(items);
    localStorage.setItem("cart", JSON.stringify(items));
  };

  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) => {
      if (item.id !== id) {
        return item;
      }

      const currentQuantity = Number(item.cartQuantity || 1);
      const availableStock = Number(item.quantity || 0);

      if (currentQuantity >= availableStock) {
        alert("You cannot add more than the available stock.");
        return item;
      }

      return {
        ...item,
        cartQuantity: currentQuantity + 1,
      };
    });

    updateCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cartItems
      .map((item) => {
        if (item.id !== id) {
          return item;
        }

        const currentQuantity = Number(item.cartQuantity || 1);

        return {
          ...item,
          cartQuantity: currentQuantity - 1,
        };
      })
      .filter(
        (item) => Number(item.cartQuantity || 0) > 0
      );

    updateCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter(
      (item) => item.id !== id
    );

    updateCart(updatedCart);
  };

  const getProductImage = (item) => {
    if (item.image) {
      if (
        item.image.startsWith("http://") ||
        item.image.startsWith("https://")
      ) {
        return item.image;
      }

      return `${API_URL}/uploads/${item.image}`;
    }

    return null;
  };

  const getProductIcon = (item) => {
    const category = item.category?.toLowerCase();

    if (category === "fruits") {
      return "🍎";
    }

    if (category === "vegetables") {
      return "🥕";
    }

    if (category === "dairy") {
      return "🥛";
    }

    if (category === "grains") {
      return "🌾";
    }

    return "🌱";
  };

  const subtotal = cartItems.reduce(
    (total, item) => {
      const price = Number(item.price || 0);
      const quantity = Number(item.cartQuantity || 1);

      return total + price * quantity;
    },
    0
  );

  const deliveryFee = subtotal > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;

  /* =========================
     EMPTY CART
  ========================= */

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">
            🛒
          </div>

          <h2>Your cart is empty</h2>

          <p>
            Add fresh products from local farmers.
          </p>

          <button
            className="shop-btn"
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  /* =========================
     CART PAGE
  ========================= */

  return (
    <div className="cart-page">

      {/* Header */}

      <div className="cart-header">
        <div>
          <span className="cart-label">
            LOCAL FARM
          </span>

          <h1>Your Cart 🛒</h1>

          <p>
            Review your products before checkout.
          </p>
        </div>

        <button
          className="back-products-btn"
          onClick={() => navigate("/products")}
        >
          ← Continue Shopping
        </button>
      </div>

      <div className="cart-layout">

        {/* =========================
            CART ITEMS
        ========================= */}

        <div className="cart-items">

          <div className="cart-items-header">
            <h2>Cart Items</h2>

            <span>
              {cartItems.length}{" "}
              {cartItems.length === 1
                ? "item"
                : "items"}
            </span>
          </div>

          {cartItems.map((item) => {
            const quantity = Number(
              item.cartQuantity || 1
            );

            const price = Number(
              item.price || 0
            );

            const image = getProductImage(item);

            return (
              <div
                className="cart-item"
                key={item.id}
              >

                {/* Product Image */}

                <div className="cart-product-icon">
                  {image ? (
                    <img
                      src={image}
                      alt={item.name}
                      className="cart-product-image"
                      onError={(e) => {
                        e.currentTarget.style.display =
                          "none";

                        e.currentTarget.parentElement
                          .classList.add(
                            "show-product-icon"
                          );
                      }}
                    />
                  ) : (
                    <span>
                      {item.icon ||
                        getProductIcon(item)}
                    </span>
                  )}
                </div>

                {/* Product Information */}

                <div className="cart-product-info">

                  <span className="cart-product-category">
                    {item.category ||
                      "Farm Fresh"}
                  </span>

                  <h2>{item.name}</h2>

                  <p>
                    ₹{price.toFixed(2)} / unit
                  </p>

                  {item.farmer_name && (
                    <small>
                      👨‍🌾 {item.farmer_name}
                    </small>
                  )}

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeItem(item.id)
                    }
                  >
                    🗑 Remove
                  </button>

                </div>

                {/* Quantity */}

                <div className="quantity-section">

                  <span className="quantity-label">
                    Quantity
                  </span>

                  <div className="quantity-control">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>
                      {quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>
                </div>

                {/* Total */}

                <div className="item-total">
                  ₹
                  {(price * quantity).toFixed(2)}
                </div>

              </div>
            );
          })}
        </div>

        {/* =========================
            ORDER SUMMARY
        ========================= */}

        <div className="cart-summary">

          <h2>Order Summary</h2>

          <div className="summary-line">
            <span>Subtotal</span>

            <strong>
              ₹{subtotal.toFixed(2)}
            </strong>
          </div>

          <div className="summary-line">
            <span>Delivery Fee</span>

            <strong>
              ₹{deliveryFee.toFixed(2)}
            </strong>
          </div>

          <div className="summary-divider" />

          <div className="summary-total">
            <span>Total</span>

            <strong>
              ₹{total.toFixed(2)}
            </strong>
          </div>

          <button
            className="checkout-btn"
            onClick={() =>
              navigate("/checkout")
            }
          >
            Proceed to Checkout
            <span>→</span>
          </button>

          <div className="secure-checkout">
            🔒 Secure checkout
          </div>

        </div>

      </div>
    </div>
  );
}

export default Cart;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Products.css";

const API_URL = "http://localhost:3000/api";

function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* =========================
     LOAD PRODUCTS
  ========================= */

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        const response = await fetch(
          `${API_URL}/products`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to load products"
          );
        }

        if (active) {
          setProducts(
            Array.isArray(data) ? data : []
          );
        }
      } catch (err) {
        console.error(
          "Products error:",
          err
        );

        if (active) {
          setError(
            err.message ||
              "Failed to load products"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  /* =========================
     CATEGORY EMOJI
  ========================= */

  const getProductIcon = (category) => {
    switch (
      category?.toLowerCase()
    ) {
      case "fruits":
        return "🍎";

      case "vegetables":
        return "🥕";

      case "dairy":
        return "🥛";

      case "grains":
        return "🌾";

      default:
        return "🌱";
    }
  };

  /* =========================
     IMAGE URL
  ========================= */

  const getImageUrl = (image) => {
    if (!image) {
      return "";
    }

    const imageValue = String(image).trim();

    if (!imageValue) {
      return "";
    }

    if (
      imageValue.startsWith("http://") ||
      imageValue.startsWith("https://")
    ) {
      return imageValue;
    }

    if (imageValue.startsWith("/")) {
      return `http://localhost:3000${imageValue}`;
    }

    return `http://localhost:3000/${imageValue}`;
  };

  /* =========================
     ADD TO CART
  ========================= */

  const handleAddToCart = (product) => {
    const savedUser =
      localStorage.getItem("user");

    if (!savedUser) {
      alert(
        "Please login to order products."
      );

      navigate("/login");
      return;
    }

    let user;

    try {
      user = JSON.parse(savedUser);
    } catch (err) {
      console.error(
        "Invalid user data:",
        err
      );

      localStorage.removeItem("user");

      alert("Please login again.");

      navigate("/login");

      return;
    }

    /* Admin cannot purchase */

    if (user.role === "admin") {
      alert(
        "Admin accounts cannot place orders."
      );

      return;
    }

    let cart;

    try {
      cart = JSON.parse(
        localStorage.getItem("cart") ||
          "[]"
      );

      if (!Array.isArray(cart)) {
        cart = [];
      }
    } catch (err) {
      console.error(
        "Invalid cart data:",
        err
      );

      cart = [];
    }

    const existingProduct =
      cart.find(
        (item) =>
          item.id === product.id
      );

    let updatedCart;

    if (existingProduct) {
      if (
        (existingProduct.cartQuantity ||
          1) >=
        Number(product.quantity)
      ) {
        alert(
          "You cannot add more than the available stock."
        );

        return;
      }

      updatedCart = cart.map(
        (item) =>
          item.id === product.id
            ? {
                ...item,
                cartQuantity:
                  (item.cartQuantity ||
                    1) + 1,
              }
            : item
      );
    } else {
      updatedCart = [
        ...cart,
        {
          ...product,
          cartQuantity: 1,
        },
      ];
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    alert(
      `${product.name} added to cart!`
    );
  };

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <div className="products-page">
        <div className="products-message">
          <div className="loading-spinner"></div>

          <p>
            Loading fresh products...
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
      <div className="products-page">
        <div className="products-error">

          <div className="error-icon">
            ⚠️
          </div>

          <h2>
            Unable to Load Products
          </h2>

          <p>{error}</p>

          <button
            className="retry-btn"
            onClick={() =>
              window.location.reload()
            }
          >
            Try Again
          </button>

        </div>
      </div>
    );
  }

  /* =========================
     PAGE
  ========================= */

  return (
    <div className="products-page">

      {/* HEADER */}

      <div className="products-page-header">

        <div className="products-heading">

          <span className="products-label">
            LOCAL FARM
          </span>

          <h1>
            Fresh Products 🌱
          </h1>

          <p>
            Buy fresh products directly
            from local farmers.
          </p>

        </div>

        <button
          className="cart-btn"
          onClick={() =>
            navigate("/cart")
          }
        >
          🛒
          <span>Cart</span>
        </button>

      </div>

      {/* PRODUCTS */}

      {products.length === 0 ? (

        <div className="products-message empty-products">

          <div className="empty-icon">
            🌱
          </div>

          <h2>
            No Products Available
          </h2>

          <p>
            There are currently no
            products available.
          </p>

        </div>

      ) : (

        <div className="products-grid">

          {products.map((product) => {

            const imageUrl =
              getImageUrl(
                product.image
              );

            return (

              <div
                className="product-card"
                key={product.id}
              >

                {/* =================
                    PRODUCT IMAGE
                ================= */}

                <div className="product-image">

                  {imageUrl ? (

                    <img
                      src={imageUrl}
                      alt={product.name}
                      className="product-real-image"

                      onError={(event) => {
                        console.error(
                          "Image could not load:",
                          imageUrl
                        );

                        event.currentTarget.style.display =
                          "none";

                        const fallback =
                          event.currentTarget
                            .parentElement
                            .querySelector(
                              ".product-image-fallback"
                            );

                        if (fallback) {
                          fallback.style.display =
                            "flex";
                        }
                      }}
                    />

                  ) : null}

                  {/* FALLBACK */}

                  <span
                    className="product-image-fallback"
                    style={{
                      display: imageUrl
                        ? "none"
                        : "flex",
                    }}
                  >
                    {getProductIcon(
                      product.category
                    )}
                  </span>

                </div>

                {/* =================
                    PRODUCT CONTENT
                ================= */}

                <div className="product-card-body">

                  <span className="product-category">
                    {product.category ||
                      "Farm Fresh"}
                  </span>

                  <h2>
                    {product.name}
                  </h2>

                  <p className="product-description">
                    {product.description ||
                      "Fresh quality product directly from local farmers."}
                  </p>

                  {/* FARMER */}

                  {product.farmer_name && (
                    <p className="product-farmer">
                      👨‍🌾{" "}
                      {product.farmer_name}
                    </p>
                  )}

                  {/* PRICE + STOCK */}

                  <div className="product-bottom">

                    <div className="product-price-section">

                      <strong>
                        ₹
                        {Number(
                          product.price || 0
                        ).toFixed(2)}
                      </strong>

                      <span
                        className={
                          Number(
                            product.quantity
                          ) > 0
                            ? "stock-available"
                            : "stock-out"
                        }
                      >
                        {Number(
                          product.quantity
                        ) > 0
                          ? `${product.quantity} available`
                          : "Out of stock"}
                      </span>

                    </div>

                    <button
                      className="add-cart-btn"
                      onClick={() =>
                        handleAddToCart(
                          product
                        )
                      }
                      disabled={
                        Number(
                          product.quantity
                        ) <= 0
                      }
                    >
                      {Number(
                        product.quantity
                      ) <= 0
                        ? "Out of Stock"
                        : "Add to Cart"}
                    </button>

                  </div>

                </div>

              </div>

            );
          })}

        </div>

      )}

    </div>
  );
}

export default Products;
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const API_URL = "http://localhost:3000/api";

function Home() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [user] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("user") || "null"
      );
    } catch {
      return null;
    }
  });

  /* =========================================
     LOAD PRODUCTS FROM DATABASE
  ========================================= */

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch(
          `${API_URL}/products`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load products"
          );
        }

        setProducts(
          Array.isArray(data) ? data : []
        );
      } catch (error) {
        console.error(
          "Home products error:",
          error
        );
      }
    };

    loadProducts();
  }, []);

  /* =========================================
     IMAGE URL
  ========================================= */

  const getImageUrl = (image) => {
    if (!image) {
      return "";
    }

    if (
      image.startsWith("http://") ||
      image.startsWith("https://")
    ) {
      return image;
    }

    return `http://localhost:3000${image}`;
  };

  /* =========================================
     FALLBACK ICON
  ========================================= */

  const getProductIcon = (category) => {
    switch (category?.toLowerCase()) {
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

  return (
    <div className="home-page">

      {/* =====================================
          HERO
      ===================================== */}

      <section className="hero-section">

        <div className="hero-content">

          <div className="hero-badge">
            🌱 Fresh • Local • Trusted
          </div>

          <h1 className="hero-title">
            Fresh From Local
            <span> Farmers</span>
            <br />
            Directly To You
          </h1>

          <p className="hero-description">
            LocalFarm connects consumers with local
            farmers, making it easier to discover
            fresh produce, support local agriculture,
            and enjoy fair prices.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() =>
                navigate("/products")
              }
            >
              Explore Products
            </button>

            {!user && (
              <button
                className="secondary-btn"
                onClick={() =>
                  navigate("/signup")
                }
              >
                Join LocalFarm
              </button>
            )}

          </div>

        </div>

      </section>

      {/* =====================================
          WELCOME
      ===================================== */}

      {user && (
        <section className="welcome-section">

          <div className="section-heading">

            <h2>
              Welcome,{" "}
              {user.name || user.email}! 👋
            </h2>

            <p>
              We're happy to have you on LocalFarm.
            </p>

          </div>

        </section>
      )}

      {/* =====================================
          FEATURES
      ===================================== */}

      <section className="features-section">

        <div className="section-heading">

          <h2>
            Why Choose LocalFarm?
          </h2>

          <p>
            Building a stronger connection between
            farmers and consumers.
          </p>

        </div>

        <div className="features-grid">

          <div className="feature-card">

            <div className="feature-icon">
              🌾
            </div>

            <h3>
              Direct From Farmers
            </h3>

            <p>
              Connect directly with local farmers
              and discover fresh products.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              🥬
            </div>

            <h3>
              Fresh Produce
            </h3>

            <p>
              Find fresh and locally grown
              agricultural products.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              💰
            </div>

            <h3>
              Fair Prices
            </h3>

            <p>
              Help farmers receive fair value
              while consumers get reasonable prices.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              🤝
            </div>

            <h3>
              Trusted Marketplace
            </h3>

            <p>
              A simple platform designed to
              connect local communities.
            </p>

          </div>

        </div>

      </section>

      {/* =====================================
          PRODUCTS FROM DATABASE
      ===================================== */}

      <section className="products-section">

        <div className="section-heading">

          <h2>
            Popular Products
          </h2>

          <p>
            Fresh products available from
            our local farmers.
          </p>

        </div>

        {products.length === 0 ? (

          <div className="products-empty">

            <div>
              🌱
            </div>

            <p>
              No products available right now.
            </p>

          </div>

        ) : (

          <div className="products-grid">

            {products
              .slice(0, 6)
              .map((product) => (

                <div
                  className="product-card"
                  key={product.id}
                >

                  {/* PRODUCT IMAGE */}

                  <div className="product-image">

                    {product.image ? (

                      <img
                        src={getImageUrl(
                          product.image
                        )}
                        alt={product.name}
                        onError={(event) => {
                          event.currentTarget.style.display =
                            "none";

                          if (
                            event.currentTarget
                              .nextElementSibling
                          ) {
                            event.currentTarget
                              .nextElementSibling
                              .style.display =
                              "flex";
                          }
                        }}
                      />

                    ) : null}

                    <span
                      style={{
                        display: product.image
                          ? "none"
                          : "flex",
                      }}
                    >
                      {getProductIcon(
                        product.category
                      )}
                    </span>

                  </div>

                  {/* PRODUCT INFO */}

                  <div className="product-info">

                    <span className="home-product-category">
                      {product.category ||
                        "Farm Fresh"}
                    </span>

                    <h3>
                      {product.name}
                    </h3>

                    <p>
                      {product.description ||
                        "Fresh quality product directly from local farmers."}
                    </p>

                    <div className="product-price">
                      ₹
                      {Number(
                        product.price || 0
                      ).toFixed(2)}

                      {product.quantity > 0 && (
                        <span>
                          / available
                        </span>
                      )}
                    </div>

                  </div>

                </div>

              ))}

          </div>

        )}

        <div className="products-button-wrapper">

          <button
            className="primary-btn"
            onClick={() =>
              navigate("/products")
            }
          >
            View All Products →
          </button>

        </div>

      </section>

      {/* =====================================
          CTA
      ===================================== */}

      {!user && (

        <section className="cta-section">

          <h2>
            Support Local Farmers 🌱
          </h2>

          <p>
            Join LocalFarm and become part of
            a community connecting local farmers
            and consumers.
          </p>

          <button
            className="cta-btn"
            onClick={() =>
              navigate("/signup")
            }
          >
            Create Your Account
          </button>

        </section>

      )}

    </div>
  );
}

export default Home;
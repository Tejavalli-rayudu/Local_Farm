import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AdminFarmerProducts.css";

const API_URL = "http://localhost:3000/api";

function AdminFarmerProducts() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [farmer, setFarmer] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [farmerResponse, productsResponse] =
          await Promise.all([
            fetch(`${API_URL}/admin/farmers/${id}`),
            fetch(`${API_URL}/admin/farmers/${id}/products`),
          ]);

        const farmerData = await farmerResponse.json();
        const productsData = await productsResponse.json();

        if (!farmerResponse.ok) {
          throw new Error(
            farmerData.message || "Failed to load farmer"
          );
        }

        if (!productsResponse.ok) {
          throw new Error(
            productsData.message || "Failed to load products"
          );
        }

        if (!cancelled) {
          setFarmer(farmerData);
          setProducts(
            Array.isArray(productsData)
              ? productsData
              : []
          );
        }
      } catch (err) {
        console.error("Farmer products error:", err);

        if (!cancelled) {
          setError(
            err.message || "Failed to load farmer products"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="admin-page">
        <div className="admin-container">
          <div className="admin-message">
            <div className="admin-spinner"></div>
            <h2>Loading Farmer Products...</h2>
            <p>Please wait.</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-page">
        <div className="admin-container">
          <div className="admin-message">
            <h2>Unable to Load Products</h2>
            <p>{error}</p>

            <button
              type="button"
              className="admin-btn"
              onClick={() => navigate("/admin/farmers")}
            >
              ← Back to Farmers
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-container">

        {/* BACK BUTTON */}
        <button
          type="button"
          className="admin-back-btn"
          onClick={() => navigate("/admin/farmers")}
        >
          ← Back to Farmers
        </button>

        {/* FARMER HEADER */}
        {farmer && (
          <section className="farmer-profile-header">

            <div className="farmer-profile-image">
              {farmer.image ? (
                <img
                  src={farmer.image}
                  alt={farmer.name}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="farmer-placeholder">
                  👨‍🌾
                </div>
              )}
            </div>

            <div className="farmer-profile-info">
              <span className="farmer-profile-label">
                LOCAL FARMER
              </span>

              <h1>{farmer.name}</h1>

              <p>
                📍 {farmer.location || "Location not available"}
              </p>

              {farmer.phone && (
                <p>📞 {farmer.phone}</p>
              )}

              {farmer.email && (
                <p>✉️ {farmer.email}</p>
              )}

              <p className="farmer-description">
                {farmer.description ||
                  "Local farmer providing fresh farm products."}
              </p>
            </div>

          </section>
        )}

        {/* PRODUCTS TITLE */}
        <div className="farmer-products-heading">
          <div>
            <h2>
              Products by {farmer?.name || "Farmer"}
            </h2>

            <p>
              {products.length} product
              {products.length !== 1 ? "s" : ""}
              {" "}available
            </p>
          </div>
        </div>

        {/* NO PRODUCTS */}
        {products.length === 0 ? (
          <div className="admin-message">
            <div className="admin-message-icon">
              🌱
            </div>

            <h2>No Products Found</h2>

            <p>
              This farmer has not added any products yet.
            </p>
          </div>
        ) : (
          <div className="farmer-products-grid">

            {products.map((product) => (
              <article
                className="farmer-product-card"
                key={product.id}
              >

                {/* PRODUCT IMAGE */}
                <div className="farmer-product-image">

                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display =
                          "none";
                        event.currentTarget.parentElement.classList.add(
                          "image-error"
                        );
                      }}
                    />
                  ) : (
                    <div className="product-image-placeholder">
                      🌱
                      <span>No Image</span>
                    </div>
                  )}

                </div>

                {/* PRODUCT CONTENT */}
                <div className="farmer-product-content">

                  <span className="product-category">
                    {product.category ||
                      "Farm Product"}
                  </span>

                  <h3>{product.name}</h3>

                  <p className="product-description">
                    {product.description ||
                      "Fresh quality farm product."}
                  </p>

                  <div className="product-details">

                    <div>
                      <span>Price</span>
                      <strong>
                        ₹{Number(product.price || 0).toFixed(2)}
                      </strong>
                    </div>

                    <div>
                      <span>Stock</span>
                      <strong>
                        {product.quantity || 0}
                      </strong>
                    </div>

                  </div>

                </div>
              </article>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default AdminFarmerProducts;
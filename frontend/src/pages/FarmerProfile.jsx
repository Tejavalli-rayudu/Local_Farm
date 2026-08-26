/* eslint-disable react-hooks/set-state-in-effect */

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import "./FarmerProfile.css";

const API_URL = "http://localhost:3000/api";

function FarmerProfile() {
  const { farmerId } = useParams();
  const navigate = useNavigate();

  const [farmer, setFarmer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // LOAD FARMER
  // =====================================================

  const loadFarmer = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/farmers/${farmerId}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to load farmer profile"
        );
      }

      setFarmer(data);
    } catch (err) {
      console.error(
        "Farmer profile error:",
        err
      );

      setError(
        err.message ||
          "Unable to load farmer profile"
      );
    } finally {
      setLoading(false);
    }
  }, [farmerId]);

  // =====================================================
  // LOAD PROFILE
  // =====================================================

  useEffect(() => {
    loadFarmer();
  }, [loadFarmer]);

  // =====================================================
  // LOADING SCREEN
  // =====================================================

  if (loading) {
    return (
      <div className="farmer-profile-page">

        <div className="profile-loading">

          <div className="profile-spinner"></div>

          <h2>
            Loading Farmer Profile...
          </h2>

          <p>
            Getting the latest information
            from the farm.
          </p>

        </div>

      </div>
    );
  }

  // =====================================================
  // ERROR SCREEN
  // =====================================================

  if (error || !farmer) {
    return (
      <div className="farmer-profile-page">

        <div className="profile-error">

          <div className="profile-error-icon">
            !
          </div>

          <h2>
            Farmer Not Found
          </h2>

          <p>
            {error ||
              "We couldn't find this farmer."}
          </p>

          <div className="profile-error-actions">

            <button
              type="button"
              onClick={() =>
                navigate("/farmers")
              }
            >
              ← Back to Farmers
            </button>

            <button
              type="button"
              className="retry-btn"
              onClick={loadFarmer}
            >
              Try Again
            </button>

          </div>

        </div>

      </div>
    );
  }

  // =====================================================
  // FARMER DATA
  // =====================================================

  const name =
    farmer.name ||
    farmer.farmer_name ||
    "Local Farmer";

  const location =
    farmer.location ||
    farmer.address ||
    "Local Farm";

  const rating = Number(
    farmer.rating || 4.5
  );

  const experience = Number(
    farmer.experience || 0
  );

  const products = Number(
    farmer.product_count || 0
  );

  const description =
    farmer.description ||
    "Dedicated to growing fresh, healthy and quality farm products using responsible and sustainable farming practices.";

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <div className="farmer-profile-page">

      <div className="farmer-profile-container">

        {/* =================================================
            BACK BUTTON
        ================================================= */}

        <button
          type="button"
          className="profile-back-btn"
          onClick={() =>
            navigate("/farmers")
          }
        >
          <span>←</span>

          Back to Farmers
        </button>


        {/* =================================================
            PROFILE HERO
        ================================================= */}

        <section className="profile-hero">

          {/* FARMER EMOJI */}

          <div className="profile-image-wrapper">

            <div className="profile-farmer-avatar">
              👨‍🌾
            </div>

            <div className="profile-image-glow"></div>

            <span className="profile-verified">
              ✓ Verified Farmer
            </span>

          </div>


          {/* FARMER INFORMATION */}

          <div className="profile-main-content">

            <div className="profile-title-row">

              <div>

                <span className="profile-label">
                  LOCALFARM COMMUNITY
                </span>

                <h1>
                  {name}
                </h1>

              </div>

              <span className="profile-active">
                ● Active
              </span>

            </div>


            {/* LOCATION */}

            <p className="profile-location">
              <span>📍</span>
              {location}
            </p>


            {/* RATING */}

            <div className="profile-rating">

              <span className="rating-star">
                ★
              </span>

              <strong>
                {rating.toFixed(1)}
              </strong>

              <span>
                Excellent Farmer
              </span>

            </div>


            {/* DESCRIPTION */}

            <p className="profile-description">
              {description}
            </p>


            {/* STATS */}

            <div className="profile-stats">

              <div className="profile-stat">

                <span>
                  Products
                </span>

                <strong>
                  {products}
                </strong>

              </div>


              <div className="profile-stat">

                <span>
                  Experience
                </span>

                <strong>
                  {experience
                    ? `${experience} yrs`
                    : "—"}
                </strong>

              </div>


              <div className="profile-stat">

                <span>
                  Rating
                </span>

                <strong>
                  {rating.toFixed(1)}
                </strong>

              </div>

            </div>

          </div>

        </section>


        {/* =================================================
            CONTENT
        ================================================= */}

        <div className="profile-layout">

          {/* ABOUT */}

          <section className="profile-card about-card">

            <div className="section-heading">

              <div className="section-icon">
                🌱
              </div>

              <div>

                <h2>
                  About the Farmer
                </h2>

                <p>
                  Know more about the person
                  behind your food.
                </p>

              </div>

            </div>


            <p className="about-text">
              {description}
            </p>


            <div className="farmer-highlights">

              <div className="highlight-item">

                <span className="highlight-icon">
                  🌾
                </span>

                <div>

                  <strong>
                    Quality Farming
                  </strong>

                  <small>
                    Fresh and carefully
                    grown products
                  </small>

                </div>

              </div>


              <div className="highlight-item">

                <span className="highlight-icon">
                  ♻️
                </span>

                <div>

                  <strong>
                    Sustainable
                  </strong>

                  <small>
                    Responsible farming
                    practices
                  </small>

                </div>

              </div>


              <div className="highlight-item">

                <span className="highlight-icon">
                  🤝
                </span>

                <div>

                  <strong>
                    Trusted
                  </strong>

                  <small>
                    Direct connection
                    with customers
                  </small>

                </div>

              </div>

            </div>

          </section>


          {/* FARMER DETAILS */}

          <section className="profile-card details-card">

            <div className="section-heading">

              <div className="section-icon">
                📋
              </div>

              <div>

                <h2>
                  Farmer Details
                </h2>

                <p>
                  Quick information
                </p>

              </div>

            </div>


            <div className="details-list">

              <div>

                <span>
                  Name
                </span>

                <strong>
                  {name}
                </strong>

              </div>


              <div>

                <span>
                  Location
                </span>

                <strong>
                  {location}
                </strong>

              </div>


              <div>

                <span>
                  Experience
                </span>

                <strong>
                  {experience
                    ? `${experience} years`
                    : "Not specified"}
                </strong>

              </div>


              <div>

                <span>
                  Products
                </span>

                <strong>
                  {products} products
                </strong>

              </div>


              <div>

                <span>
                  Status
                </span>

                <strong className="status-text">
                  ✓ Verified
                </strong>

              </div>

            </div>

          </section>

        </div>


        {/* =================================================
            STATISTICS
        ================================================= */}

        <section className="profile-bottom">

          <div className="bottom-stat">

            <span>
              🌱
            </span>

            <strong>
              {products}
            </strong>

            <small>
              Farm Products
            </small>

          </div>


          <div className="bottom-stat">

            <span>
              ⭐
            </span>

            <strong>
              {rating.toFixed(1)}
            </strong>

            <small>
              Average Rating
            </small>

          </div>


          <div className="bottom-stat">

            <span>
              🌾
            </span>

            <strong>
              {experience || "—"}
            </strong>

            <small>
              Years Experience
            </small>

          </div>


          <div className="bottom-stat">

            <span>
              ✓
            </span>

            <strong>
              100%
            </strong>

            <small>
              Verified
            </small>

          </div>

        </section>


        {/* =================================================
            CTA
        ================================================= */}

        <section className="profile-cta">

          <div>

            <span className="cta-label">
              SUPPORT LOCAL FARMING
            </span>

            <h2>
              Fresh food starts
              <br />
              with local farmers.
            </h2>

            <p>
              Discover fresh products
              directly from farmers
              in your community.
            </p>

          </div>


          <button
            type="button"
            onClick={() =>
              navigate("/products")
            }
          >
            Explore Products

            <span>
              →
            </span>

          </button>

        </section>

      </div>

    </div>
  );
}

export default FarmerProfile;
/* eslint-disable react-hooks/set-state-in-effect */

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import "./Farmers.css";

const API_URL = "http://localhost:3000/api";

function Farmers() {
  const navigate = useNavigate();

  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  const [favorites, setFavorites] = useState([]);

  // =====================================================
  // LOAD FARMERS
  // =====================================================

  const loadFarmers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/farmers`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load farmers"
        );
      }

      setFarmers(
        Array.isArray(data) ? data : []
      );
    } catch (err) {
      console.error("Farmers error:", err);

      setError(
        err.message ||
          "Failed to load farmers"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // =====================================================
  // LOAD WHEN PAGE OPENS
  // =====================================================

  useEffect(() => {
    loadFarmers();
  }, [loadFarmers]);

  // =====================================================
  // GET LOCATIONS
  // =====================================================

  const locations = useMemo(() => {
    const values = farmers
      .map(
        (farmer) =>
          farmer.location ||
          farmer.address ||
          ""
      )
      .filter(Boolean);

    return [
      "All",
      ...new Set(values),
    ];
  }, [farmers]);

  // =====================================================
  // FILTER + SORT FARMERS
  // =====================================================

  const filteredFarmers = useMemo(() => {
    let result = farmers.filter((farmer) => {
      const name =
        farmer.name ||
        farmer.farmer_name ||
        "";

      const farmerLocation =
        farmer.location ||
        farmer.address ||
        "";

      const searchText =
        search.toLowerCase().trim();

      const matchesSearch =
        name
          .toLowerCase()
          .includes(searchText) ||
        farmerLocation
          .toLowerCase()
          .includes(searchText);

      const matchesLocation =
        location === "All" ||
        farmerLocation === location;

      return (
        matchesSearch &&
        matchesLocation
      );
    });

    if (sortBy === "name") {
      result.sort((a, b) =>
        (
          a.name ||
          a.farmer_name ||
          ""
        ).localeCompare(
          b.name ||
            b.farmer_name ||
            ""
        )
      );
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) =>
          Number(b.rating || 0) -
          Number(a.rating || 0)
      );
    }

    if (sortBy === "experience") {
      result.sort(
        (a, b) =>
          Number(b.experience || 0) -
          Number(a.experience || 0)
      );
    }

    if (sortBy === "products") {
      result.sort(
        (a, b) =>
          Number(b.product_count || 0) -
          Number(a.product_count || 0)
      );
    }

    return result;
  }, [
    farmers,
    search,
    location,
    sortBy,
  ]);

  // =====================================================
  // FAVORITE FARMER
  // =====================================================

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter(
            (item) => item !== id
          )
        : [...previous, id]
    );
  };

  // =====================================================
  // LOADING SCREEN
  // =====================================================

  if (loading) {
    return (
      <div className="farmers-page">
        <div className="farmers-container">

          <div className="farmers-message">

            <div className="farmers-spinner"></div>

            <h2>
              Finding Our Farmers...
            </h2>

            <p>
              Connecting you with trusted
              local farmers.
            </p>

          </div>

        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR SCREEN
  // =====================================================

  if (error) {
    return (
      <div className="farmers-page">
        <div className="farmers-container">

          <div className="farmers-message">

            <div className="farmers-message-icon">
              ⚠️
            </div>

            <h2>
              Unable to Load Farmers
            </h2>

            <p>
              {error}
            </p>

            <button
              type="button"
              className="farmers-primary-btn"
              onClick={loadFarmers}
            >
              Try Again
            </button>

          </div>

        </div>
      </div>
    );
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <div className="farmers-page">

      <div className="farmers-container">

        {/* ================= HERO ================= */}

        <section className="farmers-hero">

          <div className="hero-content">

            <span className="farmers-label">
              🌱 LOCALFARM COMMUNITY
            </span>

            <h1>
              Meet the Farmers
              <br />
              Behind Your Food
            </h1>

            <p>
              Connect directly with trusted
              local farmers and discover fresh,
              quality products grown with care.
            </p>

            <div className="hero-highlights">

              <div>
                <strong>
                  {farmers.length}+
                </strong>

                <span>
                  Farmers
                </span>
              </div>

              <div>
                <strong>
                  100%
                </strong>

                <span>
                  Local
                </span>
              </div>

              <div>
                <strong>
                  🌱
                </strong>

                <span>
                  Fresh
                </span>
              </div>

            </div>

          </div>

          <div className="hero-farmer">

            <div className="hero-circle">
              👨‍🌾
            </div>

            <span className="hero-leaf leaf-one">
              🌿
            </span>

            <span className="hero-leaf leaf-two">
              🍃
            </span>

            <span className="hero-leaf leaf-three">
              🌱
            </span>

          </div>

        </section>


        {/* ================= SEARCH ================= */}

        <section className="farmers-tools">

          <div className="search-box">

            <span>
              🔍
            </span>

            <input
              type="text"
              placeholder="Search farmers or locations..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            {search && (
              <button
                type="button"
                onClick={() =>
                  setSearch("")
                }
              >
                ×
              </button>
            )}

          </div>


          {/* LOCATION */}

          <select
            value={location}
            onChange={(event) =>
              setLocation(
                event.target.value
              )
            }
          >
            {locations.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item === "All"
                  ? "📍 All Locations"
                  : item}
              </option>
            ))}
          </select>


          {/* SORT */}

          <select
            value={sortBy}
            onChange={(event) =>
              setSortBy(
                event.target.value
              )
            }
          >
            <option value="name">
              Sort: Name
            </option>

            <option value="rating">
              Sort: Rating
            </option>

            <option value="experience">
              Sort: Experience
            </option>

            <option value="products">
              Sort: Products
            </option>

          </select>

        </section>


        {/* ================= RESULTS ================= */}

        <div className="farmers-results">

          <div>

            <h2>
              Local Farmers
            </h2>

            <p>
              Showing{" "}
              <strong>
                {filteredFarmers.length}
              </strong>{" "}
              of{" "}
              <strong>
                {farmers.length}
              </strong>{" "}
              farmers
            </p>

          </div>


          {(search ||
            location !== "All") && (

            <button
              type="button"
              className="clear-filters"
              onClick={() => {
                setSearch("");
                setLocation("All");
              }}
            >
              Clear Filters
            </button>

          )}

        </div>


        {/* ================= NO RESULTS ================= */}

        {filteredFarmers.length === 0 ? (

          <div className="farmers-message">

            <div className="farmers-message-icon">
              🔍
            </div>

            <h2>
              No Farmers Found
            </h2>

            <p>
              Try changing your search or
              location filter.
            </p>

            <button
              type="button"
              className="farmers-primary-btn"
              onClick={() => {
                setSearch("");
                setLocation("All");
              }}
            >
              Show All Farmers
            </button>

          </div>

        ) : (

          /* ================= FARMER GRID ================= */

          <div className="farmers-grid">

            {filteredFarmers.map(
              (farmer) => {

                const farmerId =
                  farmer.id;

                const name =
                  farmer.name ||
                  farmer.farmer_name ||
                  "Local Farmer";

                const farmerLocation =
                  farmer.location ||
                  farmer.address ||
                  "Local Farm";

                const experience =
                  Number(
                    farmer.experience || 0
                  );

                const products =
                  Number(
                    farmer.product_count || 0
                  );

                const rating =
                  Number(
                    farmer.rating || 4.5
                  );

                const isFavorite =
                  favorites.includes(
                    farmerId
                  );

                return (
                  <article
                    className="farmer-card"
                    key={farmerId}
                  >

                    {/* IMAGE */}

                    <div className="farmer-image">

                      {farmer.image ? (

                        <img
                          src={farmer.image}
                          alt={name}
                        />

                      ) : (

                        <div className="farmer-avatar">
                          👨‍🌾
                        </div>

                      )}


                      {/* FAVORITE */}

                      <button
                        type="button"
                        className={`favorite-btn ${
                          isFavorite
                            ? "active"
                            : ""
                        }`}
                        onClick={() =>
                          toggleFavorite(
                            farmerId
                          )
                        }
                        title="Favorite farmer"
                      >
                        {isFavorite
                          ? "♥"
                          : "♡"}
                      </button>


                      {/* VERIFIED */}

                      <span className="verified-tag">
                        ✓ Verified
                      </span>

                    </div>


                    {/* CONTENT */}

                    <div className="farmer-content">

                      <h2>
                        {name}
                      </h2>

                      <p className="farmer-location">
                        📍{" "}
                        {farmerLocation}
                      </p>


                      {/* RATING */}

                      <div className="farmer-rating">

                        <span>
                          ★
                        </span>

                        <strong>
                          {rating.toFixed(1)}
                        </strong>

                        <small>
                          Excellent
                        </small>

                      </div>


                      {/* DESCRIPTION */}

                      <p className="farmer-description">

                        {farmer.description ||
                          "Growing fresh and quality farm products with care and sustainable farming practices."}

                      </p>


                      {/* STATS */}

                      <div className="farmer-info">

                        <div>

                          <span>
                            Products
                          </span>

                          <strong>
                            {products}
                          </strong>

                        </div>

                        <div>

                          <span>
                            Experience
                          </span>

                          <strong>
                            {experience
                              ? `${experience} yrs`
                              : "—"}
                          </strong>

                        </div>

                      </div>


                      {/* PROFILE */}

                      <button
                        type="button"
                        className="view-farmer-btn"
                        onClick={() =>
                          navigate(
                            `/farmers/${farmerId}`
                          )
                        }
                      >
                        <span>
                          View Farmer Profile
                        </span>

                        <span>
                          →
                        </span>

                      </button>

                    </div>

                  </article>
                );
              }
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default Farmers;
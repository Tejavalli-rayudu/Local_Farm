import "./Dashboard.css";

function Dashboard() {
  return (
    <>
    

      <div className="dashboard">
        <div className="dashboard-header">
          <div>
            <h1>Welcome to Local Farm 🌱</h1>
            <p>Fresh products directly from local farmers.</p>
          </div>
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">🛒</div>
            <div>
              <h3>Products</h3>
              <p>120+</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">👨‍🌾</div>
            <div>
              <h3>Farmers</h3>
              <p>35+</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div>
              <h3>Orders</h3>
              <p>250+</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div>
              <h3>Customers</h3>
              <p>180+</p>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="welcome-card">
            <h2>Fresh From Farm to Your Table 🥕</h2>
            <p>
              Discover fresh and locally grown products from farmers
              around you.
            </p>

            <button onClick={() => (window.location.href = "/products")}>
              Explore Products
            </button>
          </div>

          <div className="quick-card">
            <h2>Quick Actions</h2>

            <div className="quick-actions">
              <button onClick={() => (window.location.href = "/products")}>
                🛒 View Products
              </button>

              <button onClick={() => (window.location.href = "/orders")}>
                📦 My Orders
              </button>

              <button onClick={() => (window.location.href = "/farmers")}>
                👨‍🌾 View Farmers
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
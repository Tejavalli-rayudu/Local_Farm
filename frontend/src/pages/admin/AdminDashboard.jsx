import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

const API_URL = "http://localhost:3000/api";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    users: 0,
    admins: 0,
    products: 0,
    stock: 0,
  });

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadDashboard = async () => {
      try {
        const response = await fetch(
          `${API_URL}/admin/dashboard`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load dashboard"
          );
        }

        if (mounted) {
          setStats({
            users: Number(data.totalUsers || 0),
            admins: Number(data.totalAdmins || 0),
            products: Number(data.totalProducts || 0),
            stock: Number(data.totalStock || 0),
          });

          setUsers(data.recentUsers || []);
          setProducts(data.recentProducts || []);
        }
      } catch (error) {
        console.error(
          "Dashboard loading error:",
          error
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="admin-dashboard">

      {/* HEADER */}

      <div className="dashboard-header">
        <h1>Admin Dashboard 📊</h1>

        <p>
          Overview of your LocalFarm marketplace.
        </p>
      </div>

      {/* STAT CARDS */}

      <div className="dashboard-stats">

        <div className="stat-card">
          <div className="stat-icon">
            👥
          </div>

          <div className="stat-content">
            <span>Total Users</span>

            <h2>{stats.users}</h2>

            <p>
              {stats.users} customers
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            🛡️
          </div>

          <div className="stat-content">
            <span>Total Admins</span>

            <h2>{stats.admins}</h2>

            <p>
              System administrators
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            🛒
          </div>

          <div className="stat-content">
            <span>Total Products</span>

            <h2>{stats.products}</h2>

            <p>
              Marketplace products
            </p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            📦
          </div>

          <div className="stat-content">
            <span>Total Stock</span>

            <h2>{stats.stock}</h2>

            <p>
              Available quantity
            </p>
          </div>
        </div>

      </div>

      {/* RECENT SECTIONS */}

      <div className="dashboard-sections">

        {/* RECENT USERS */}

        <section className="dashboard-card">

          <div className="section-header">
            <div>
              <h2>Recent Users</h2>

              <p>
                Latest registered users
              </p>
            </div>

            <button
              onClick={() =>
                navigate("/admin/users")
              }
            >
              View All
            </button>
          </div>

          {loading ? (
            <div className="dashboard-message">
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="dashboard-message">
              No users found.
            </div>
          ) : (
            <div className="dashboard-list">

              {users.slice(0, 5).map((user) => (
                <div
                  className="dashboard-row"
                  key={user.id}
                >
                  <div className="row-info">
                    <strong>
                      {user.name ||
                        user.email}
                    </strong>

                    <small>
                      {user.email}
                    </small>
                  </div>

                  <span
                    className={`role-badge ${
                      user.role === "admin"
                        ? "admin-role"
                        : "customer-role"
                    }`}
                  >
                    {user.role}
                  </span>
                </div>
              ))}

            </div>
          )}

        </section>

        {/* RECENT PRODUCTS */}

        <section className="dashboard-card">

          <div className="section-header">
            <div>
              <h2>Recent Products</h2>

              <p>
                Latest marketplace products
              </p>
            </div>

            <button
              onClick={() =>
                navigate("/admin/products")
              }
            >
              Manage
            </button>
          </div>

          {loading ? (
            <div className="dashboard-message">
              Loading products...
            </div>
          ) : products.length === 0 ? (
            <div className="dashboard-message">
              No products found.
            </div>
          ) : (
            <div className="dashboard-list">

              {products
                .slice(0, 5)
                .map((product) => (
                  <div
                    className="dashboard-row"
                    key={product.id}
                  >
                    <div className="row-info">
                      <strong>
                        {product.name}
                      </strong>

                      <small>
                        {product.category}
                      </small>
                    </div>

                    <strong className="product-price">
                      ₹
                      {Number(
                        product.price
                      ).toFixed(2)}
                    </strong>
                  </div>
                ))}

            </div>
          )}

        </section>

      </div>

    </div>
  );
}

export default AdminDashboard;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      return null;
    }

    try {
      return JSON.parse(storedUser);
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  useEffect(() => {
    const handleUserLogin = () => {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        setUser(null);
        return;
      }

      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    };

    const handleUserLogout = () => {
      setUser(null);
    };

    window.addEventListener("userLogin", handleUserLogin);
    window.addEventListener("userLogout", handleUserLogout);

    return () => {
      window.removeEventListener("userLogin", handleUserLogin);
      window.removeEventListener("userLogout", handleUserLogout);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("userLogout"));

    navigate("/login");
  };

  const handleNavigation = (event, path) => {
    event.preventDefault();
    navigate(path);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div
        className="navbar-logo"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
      >
        🌱 LocalFarm
      </div>

      {/* Navigation Links */}
      <div className="navbar-links">

        {/* Common Links */}
        <a
          href="/"
          onClick={(event) => handleNavigation(event, "/")}
        >
          Home
        </a>

        <a
          href="/products"
          onClick={(event) =>
            handleNavigation(event, "/products")
          }
        >
          Products
        </a>

        {/* =========================
            ADMIN NAVIGATION
        ========================= */}
        {user?.role === "admin" && (
          <>
            <a
              href="/admin"
              onClick={(event) =>
                handleNavigation(event, "/admin")
              }
            >
              Admin Dashboard
            </a>

            <a
              href="/admin/products"
              onClick={(event) =>
                handleNavigation(event, "/admin/products")
              }
            >
              Manage Products
            </a>

            <a
              href="/admin/users"
              onClick={(event) =>
                handleNavigation(event, "/admin/users")
              }
            >
              Manage Users
            </a>

            <a
              href="/admin/farmers"
              onClick={(event) =>
                handleNavigation(event, "/admin/farmers")
              }
            >
              Manage Farmers
            </a>

            <a
              href="/admin/orders"
              onClick={(event) =>
                handleNavigation(event, "/admin/orders")
              }
            >
              Orders
            </a>
          </>
        )}

        {/* =========================
    CUSTOMER NAVIGATION
========================= */}

{user?.role !== "admin" && user && (
  <>
    <a
      href="/dashboard"
      onClick={(event) =>
        handleNavigation(event, "/dashboard")
      }
    >
      Dashboard
    </a>

    <a
      href="/farmers"
      onClick={(event) =>
        handleNavigation(event, "/farmers")
      }
    >
      Farmers
    </a>

    <a
      href="/orders"
      onClick={(event) =>
        handleNavigation(event, "/orders")
      }
    >
      My Orders
    </a>

    <a
      href="/cart"
      onClick={(event) =>
        handleNavigation(event, "/cart")
      }
    >
      Cart 🛒
    </a>

    {/* SETTINGS */}
    <a
      href="/settings"
      onClick={(event) =>
        handleNavigation(event, "/settings")
      }
    >
      Settings ⚙️
    </a>
  </>
)}

        {/* =========================
            USER SECTION
        ========================= */}
        {user ? (
          <div className="navbar-user">

            <div className="user-info">

              <div className="user-avatar">
                {user.name
                  ? user.name.charAt(0).toUpperCase()
                  : "U"}
              </div>

              <div className="user-details">

                <span className="user-name">
                  {user.name || "User"}
                </span>

                <span className="user-role">
                  {user.role || "customer"}
                </span>

              </div>

            </div>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>
        ) : (
          <>
            <a
              href="/login"
              className="login-btn"
              onClick={(event) =>
                handleNavigation(event, "/login")
              }
            >
              Login
            </a>

            <a
              href="/signup"
              className="signup-btn"
              onClick={(event) =>
                handleNavigation(event, "/signup")
              }
            >
              Sign Up
            </a>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
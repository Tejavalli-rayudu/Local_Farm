import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings() {
  const navigate = useNavigate();

  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  };

  const user = getUser();

  const [name, setName] = useState(user?.name || "");
  const [email] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [message, setMessage] = useState("");

  const handleSave = () => {
    const updatedUser = {
      ...user,
      name,
      phone,
      address,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    setMessage("Profile updated successfully ✓");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("lastOrder");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="settings-page">
        <div className="settings-message">
          <div className="settings-message-icon">🔐</div>

          <h2>Please login first</h2>

          <p>
            Login to your LocalFarm account to access
            your settings.
          </p>

          <button
            className="settings-primary-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="settings-page">
      <div className="settings-container">

        {/* HEADER */}

        <div className="settings-header">
          <div>
            <span className="settings-label">
              LOCALFARM ACCOUNT
            </span>

            <h1>Settings ⚙️</h1>

            <p>
              Manage your profile and account preferences.
            </p>
          </div>

          <div className="profile-avatar">
            {name?.charAt(0)?.toUpperCase() || "U"}
          </div>
        </div>

        {/* PROFILE CARD */}

        <div className="settings-card">

          <div className="settings-card-header">
            <div className="settings-card-icon">
              👤
            </div>

            <div>
              <h2>Profile Information</h2>
              <p>
                Update your personal information.
              </p>
            </div>
          </div>

          <div className="settings-form">

            <div className="form-row">

              <div className="form-group">
                <label>Full Name</label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  value={email}
                  disabled
                />

                <small>
                  Email cannot be changed here.
                </small>
              </div>

            </div>

            <div className="form-row">

              <div className="form-group">
                <label>Phone Number</label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value)
                  }
                  placeholder="Enter phone number"
                />
              </div>

              <div className="form-group">
                <label>Delivery Address</label>

                <input
                  type="text"
                  value={address}
                  onChange={(e) =>
                    setAddress(e.target.value)
                  }
                  placeholder="Enter delivery address"
                />
              </div>

            </div>

            {message && (
              <div className="settings-success">
                ✓ {message}
              </div>
            )}

            <div className="settings-actions">
              <button
                className="save-settings-btn"
                onClick={handleSave}
              >
                Save Changes
              </button>

              <button
                className="cancel-settings-btn"
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </button>
            </div>

          </div>
        </div>

        {/* ACCOUNT CARD */}

        <div className="settings-card account-card">

          <div className="settings-card-header">
            <div className="settings-card-icon">
              🔒
            </div>

            <div>
              <h2>Account</h2>
              <p>
                Manage your LocalFarm account.
              </p>
            </div>
          </div>

          <div className="account-options">

            <div className="account-option">
              <div>
                <strong>My Orders</strong>
                <span>
                  View your previous orders and status.
                </span>
              </div>

              <button
                onClick={() => navigate("/orders")}
              >
                View Orders →
              </button>
            </div>

            <div className="account-option danger-option">
              <div>
                <strong>Logout</strong>
                <span>
                  Sign out from your LocalFarm account.
                </span>
              </div>

              <button onClick={handleLogout}>
                Logout
              </button>
            </div>

          </div>

        </div>

        {/* BACK */}

        <button
          className="back-dashboard-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

      </div>
    </div>
  );
}

export default Settings;
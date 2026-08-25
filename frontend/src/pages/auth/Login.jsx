import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  setMessage("");
  setError("");

  try {
    const data = await loginUser({
      email,
      password,
    });

    const loggedInUser = {
      ...data.user,
      role: String(data.user.role || "").trim().toLowerCase(),
    };

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(loggedInUser));

    console.log("Logged in user:", loggedInUser);
    console.log("User role:", loggedInUser.role);

    // Tell Navbar that login happened
    window.dispatchEvent(new Event("userLogin"));

    setMessage("Login successful!");

    setTimeout(() => {
      if (loggedInUser.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/products");
      }
    }, 500);
  } catch (err) {
    setError(err.message);
  }
};

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-icon">
          🌱
        </div>

        <h1 className="auth-title">
          Welcome Back
        </h1>

        <p className="auth-subtitle">
          Login to your LocalFarm account
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              className="form-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              className="form-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            className="auth-button"
            type="submit"
          >
            Login
          </button>

        </form>

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="auth-footer">
          Don't have an account?{" "}

          <span
            className="auth-link"
            onClick={() => navigate("/signup")}
          >
            Create Account
          </span>
        </div>

      </div>
    </div>
  );
}

export default Login;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../../services/api";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      await signupUser({
        name,
        email,
        password,
        role,
      });

      setMessage("Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1000);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="signup-page">

      <div className="signup-card">

        <div className="signup-icon">
          🌱
        </div>

        <h1 className="signup-title">
          Create Account
        </h1>

        <p className="signup-subtitle">
          Join the LocalFarm marketplace
        </p>

        <form onSubmit={handleSubmit}>

          <div className="signup-form-group">
            <label>Full Name</label>

            <input
              className="signup-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="signup-form-group">
            <label>Email</label>

            <input
              className="signup-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="signup-form-group">
            <label>Password</label>

            <input
              className="signup-input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
            />
          </div>

          <div className="signup-form-group">
            <label>Account Type</label>

            <select
              className="signup-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="customer">
                Customer
              </option>

              <option value="admin">
                Admin
              </option>
            </select>
          </div>

          <button
            className="signup-button"
            type="submit"
          >
            Create Account
          </button>

        </form>

        {message && (
          <div className="signup-success">
            {message}
          </div>
        )}

        {error && (
          <div className="signup-error">
            {error}
          </div>
        )}

        <div className="signup-footer">
          Already have an account?{" "}
          <span
            className="signup-link"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </div>

      </div>

    </div>
  );
}

export default Signup;
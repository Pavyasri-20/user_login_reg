import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterForm.css"; // same CSS as Register

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy check - replace with API auth later
    if (email && password) {
      alert("Login successful!");
      // navigate("/dashboard");  <-- can add later
    } else {
      alert("Please enter valid credentials!");
    }
  };

  return (
    <div className="background">
      <div className="register-box">
        {/* Header */}
        <div className="register-header">User Login</div>

        {/* Form */}
        <form className="register-form" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password *</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Login button */}
          <button type="submit" className="submit-btn">
            Login
          </button>

          {/* Register Link */}
          <p style={{ marginTop: "12px", textAlign: "center" }}>
            Don’t have an account?{" "}
            <span
              style={{ color: "#007bff", cursor: "pointer", fontWeight: "bold" }}
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
import React, { useState } from "react";
import "./LoginForm.css";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Only show alert, no navigation
    alert("You don’t have an account? Please register.");
  };

  return (
    <div className="background">
      <div className="login-box">
        <div className="login-header">User Login</div>

        <form className="login-form" onSubmit={handleSubmit}>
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

          {/* Submit */}
          <button type="submit" className="submit-btn">
            Login
          </button>

          {/* Link to Register */}
          <p className="switch-text">
            Don’t have an account?{" "}
            <a href="/register" className="switch-link">
              Register
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
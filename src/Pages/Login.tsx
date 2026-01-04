import React, { useState } from "react";
import "../Style/Login.css";

const Login = ({ onLoginSuccess, onGoToSignup }: any) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const validUser = existingUsers?.find((u: any) => u.email === email && u.password === password);

    if (validUser) {
      localStorage.setItem("currentUser", JSON.stringify(validUser));
      onLoginSuccess();
    } else {
      alert("Invalid Email or Password!");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-icon">↗</div>

        <h2>Employee-Login</h2>
        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <div className="auth-input-group">
            <span className="input-icon">👤</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>

          <label>Password</label>
          <div className="auth-input-group">
            <span className="input-icon">🔒</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>

          <button style={{ marginTop: "10px", borderRadius: "10px" }} type="submit">Sign In</button>
        </form>
        <button
          type="button"
          onClick={onGoToSignup}
          className="signup-link"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', textDecoration: 'underline' }}
        >
          Don't have an account? Sign Up
        </button>
      </div>
    </div>
  );
};

export default Login;

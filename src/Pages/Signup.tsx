import { useState } from "react";
import '../Style/Signup.css';

const Signup = ({ onGoToLogin }: any) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
    if (existingUsers.some((u: any) => u.email === formData.email)) {
      alert("Email already registered!");
      return;
    }
    const newUser = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
    };

    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Signup Successful! Please Login.");
    onGoToLogin();
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-icon">↗</div>

        <h2>Create Employee Account</h2>
        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <div className="auth-input-group">
            <span>👤</span>
            <input
              type="text"
              name="name"
              placeholder="Name Surname"
              onChange={handleChange}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="auth-input-group">
            <span>📧</span>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
            />
          </div>

          <label>Password</label>
          <div className="auth-input-group">
            <span>🔒</span>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              onChange={handleChange}
              required
            />
          </div>

          <label>Confirm Password</label>
          <div className="auth-input-group">
            <span>🔒</span>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Enter Password Again"
              onChange={handleChange}
              required
            />
          </div>
          <button style={{ marginTop: "10px", borderRadius: "10px" }} type="submit">Sign Up</button>
        </form>

        <button
          type="button"
          onClick={onGoToLogin}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', textDecoration: 'underline' }}
        >
          Already have an account? <span>Sign In</span>
        </button>
      </div>
    </div>

  )
}
export default Signup;
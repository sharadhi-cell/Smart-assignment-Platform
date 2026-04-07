import { useState } from "react";
import { api } from "../utils/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await api.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "teacher") {
        navigate("/teacher");
      } else {
        navigate("/student");
      }
    } catch (err) {
      alert("Login failed");
      console.error(err);
    }
  };
  return (
    <div className="login-page">
      <div className="login-overlay" />

      <div className="login-shell">
        <div className="login-panel">
          <p className="login-eyebrow">Welcome Back</p>
          <h2>Sign In To Smart Assignment</h2>
          <p className="login-subtitle">
            Continue your coursework workflow with one secure login.
          </p>

          <div className="login-form">
            <input
              className="login-input"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              className="login-input"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button className="login-submit" onClick={login}>
              Login
            </button>
          </div>

          <p className="login-meta">
            Don&apos;t have an account? <Link to="/register">Register</Link>
          </p>

          <button className="login-back" onClick={() => navigate("/")}>
            Back To Home
          </button>
        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import { api } from "../utils/api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const register = async () => {
    try {
      await api.post("/auth/register", form);
      alert("Registered Successfully ✅");
      navigate("/");
    } catch (err) {
      alert("Registration Failed");
      console.error(err);
    }
  };

  return (
    <div className="register-page">
      <div className="register-overlay" />

      <div className="register-shell">
        <div className="register-panel">
          <p className="register-eyebrow">Create Account</p>
          <h2>Join Smart Assignment</h2>
          <p className="register-subtitle">
            Build a better assignment workflow whether you are a student or teacher.
          </p>

          <div className="register-form">
            <input
              className="register-input"
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="register-input"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              className="register-input"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <select
              className="register-input register-select"
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              value={form.role}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>

            <button className="register-submit" onClick={register}>
              Register
            </button>
          </div>

          <p className="register-meta">
            Already have an account? <Link to="/login">Login</Link>
          </p>

          <button className="register-back" onClick={() => navigate("/")}>
            Back To Home
          </button>
        </div>
      </div>
    </div>
  );
}
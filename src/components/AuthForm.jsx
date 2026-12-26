import { useState } from "react";
import api from "../services/api";

export default function AuthForm({ onAuth }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const action = isRegister ? "register" : "login";
      const payload = isRegister
        ? form
        : { email: form.email, password: form.password };
      const res = await api.post(`/auth.php?action=${action}`, payload);
      onAuth(res.data.user || res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Authentication failed");
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h1>{isRegister ? "Sign Up" : "Log In"}</h1>
        {error && <p className="error-msg">{error}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isRegister && (
            <label>
              Name
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </label>
          )}

          <label>
            Email
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </label>

          <button type="submit" className="btn btn-primary">
            {isRegister ? "Create Account" : "Log In"}
          </button>
        </form>

        <p className="switch-auth">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            className="link-btn"
            onClick={() => {
              setIsRegister((r) => !r);
              setError("");
            }}
          >
            {isRegister ? "Log In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}

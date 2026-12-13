// Signup page: naya account banana. Account bante hi user login ho jata hai.

import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getErrorMessage } from "../api/api.js";
import ErrorMessage from "../components/ErrorMessage.jsx";

function Signup() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    // Server par bhejne se pehle chhoti jaanch
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError("Naam, email aur password teeno zaroori hain");
      return;
    }
    if (form.password.length < 6) {
      setError("Password kam se kam 6 akshar ka hona chahiye");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Dono password ek jaise nahi hain");
      return;
    }

    setLoading(true);
    try {
      await signup(form.name.trim(), form.email.trim(), form.password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
      setLoading(false);
    }
  }

  return (
    <div className="container auth-page">
      <div className="card auth-card">
        <h1>Signup</h1>
        <p className="muted">Ek minute me apna account banao.</p>

        <form className="form" onSubmit={handleSubmit}>
          <ErrorMessage message={error} />

          <label>
            Naam
            <input name="name" value={form.name} onChange={handleChange} placeholder="Aapka naam" autoComplete="name" />
          </label>

          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="aap@example.com" autoComplete="email" />
          </label>

          <label>
            Password
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Kam se kam 6 akshar" autoComplete="new-password" />
          </label>

          <label>
            Password dobara likhein
            <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Wahi password" autoComplete="new-password" />
          </label>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? "Account ban raha hai..." : "Account banao"}
          </button>
        </form>

        <p className="muted center">
          Pehle se account hai? <Link to="/login">Login karein</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;

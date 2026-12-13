// Login page: email aur password daal kar login karna.
// Login ke baad user wahin jata hai jahan woh jaana chahta tha (warna Dashboard).

import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getErrorMessage } from "../api/api.js";
import ErrorMessage from "../components/ErrorMessage.jsx";

function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const goTo = (location.state && location.state.from) || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Pehle se login hai to seedha Dashboard
  if (user) return <Navigate to={goTo} replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Email aur password dono likhein");
      return;
    }

    setLoading(true);
    try {
      await login(email.trim(), password);
      navigate(goTo, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
      setLoading(false);
    }
  }

  return (
    <div className="container auth-page">
      <div className="card auth-card">
        <h1>Login</h1>
        <p className="muted">Wapas aane par swagat hai!</p>

        <form className="form" onSubmit={handleSubmit}>
          <ErrorMessage message={error} />

          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="aap@example.com" autoComplete="email" />
          </label>

          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Apna password" autoComplete="current-password" />
          </label>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? "Login ho raha hai..." : "Login"}
          </button>
        </form>

        <p className="muted center">
          Account nahi hai? <Link to="/signup">Signup karein</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;

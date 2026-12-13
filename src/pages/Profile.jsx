// Profile page: apni jankari dekhna aur naam, email ya password badalna.

import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { updateProfile, getErrorMessage } from "../api/api.js";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { formatDate } from "../utils/helpers.js";

function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user.name, email: user.email, password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.email.trim()) {
      setError("Naam aur email khali nahi ho sakte");
      return;
    }
    if (form.password && form.password.length < 6) {
      setError("Naya password kam se kam 6 akshar ka ho");
      return;
    }

    setSaving(true);
    try {
      const data = await updateProfile({ name: form.name.trim(), email: form.email.trim(), password: form.password });
      updateUser(data.user);
      setForm({ ...form, password: "" });
      setSuccess("Profile update ho gayi ✅");
    } catch (err) {
      setError(getErrorMessage(err));
    }
    setSaving(false);
  }

  return (
    <div className="container narrow">
      <h1>Meri Profile</h1>

      <div className="card profile-info">
        <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <p className="profile-name">{user.name}</p>
          <p className="muted">{user.email}</p>
          <p className="muted">
            Role: <strong>{user.role === "admin" ? "Admin" : "User"}</strong> · Member since {formatDate(user.createdAt)}
          </p>
        </div>
      </div>

      <div className="card">
        <h2>Jankari badlein</h2>
        <form className="form" onSubmit={handleSubmit}>
          <ErrorMessage message={error} />
          {success && <div className="success-box">{success}</div>}

          <label>
            Naam
            <input name="name" value={form.name} onChange={handleChange} />
          </label>

          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </label>

          <label>
            Naya password (badalna na ho to khali chhod dein)
            <input type="password" name="password" value={form.password} onChange={handleChange} autoComplete="new-password" />
          </label>

          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Save ho raha hai..." : "Save karein"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;

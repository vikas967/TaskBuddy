// Upar wali navigation bar. Login hai ya nahi, uske hisaab se links badalte hain.
// Mobile par "Menu" button se links khulte/band hote hain.

import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    logout();
    closeMenu();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          ✅ TaskBuddy
        </Link>

        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu kholein">
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {user ? (
            <>
              <NavLink to="/dashboard" onClick={closeMenu}>Dashboard</NavLink>
              <NavLink to="/tasks" end onClick={closeMenu}>Tasks</NavLink>
              <NavLink to="/tasks/new" onClick={closeMenu}>+ Naya Task</NavLink>
              {user.role === "admin" && (
                <NavLink to="/admin" onClick={closeMenu}>Admin</NavLink>
              )}
              <NavLink to="/profile" onClick={closeMenu}>👤 {user.name}</NavLink>
              <button className="btn btn-light btn-small" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={closeMenu}>Login</NavLink>
              <Link to="/signup" className="btn btn-primary btn-small" onClick={closeMenu}>
                Signup
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

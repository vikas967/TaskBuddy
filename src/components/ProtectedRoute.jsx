// Yeh component private pages ki raksha karta hai.
// Login nahi hai to Login page par bhejta hai; adminOnly page par normal user ko Dashboard bhejta hai.

import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Loader from "./Loader.jsx";

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loader text="Login check ho raha hai..." />;
  }

  if (!user) {
    // Login ke baad wapas isi page par aane ke liye "from" yaad rakhte hain
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default ProtectedRoute;

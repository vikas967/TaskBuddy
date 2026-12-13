// Yeh file logged-in user ki jankari poori website me share karti hai.
// login, signup, logout aur updateUser functions yahin se milte hain: const { user, login } = useAuth();

import { createContext, useContext, useEffect, useState } from "react";
import { getMe, loginUser, logoutUser, signupUser } from "../api/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Shuru me check karte hain ki pehle se login hai ya nahi

  // Page khulte hi: agar token save hai to user ki jankari mangwao
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }
    getMe()
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    const data = await loginUser({ email, password });
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data.user;
  }

  async function signup(name, email, password) {
    const data = await signupUser({ name, email, password });
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data.user;
  }

  function logout() {
    logoutUser().catch(() => {}); // Server ko batao, par jawab ka intezaar zaroori nahi
    localStorage.removeItem("token");
    setUser(null);
  }

  // Profile badalne ke baad naya user data save karne ke liye
  function updateUser(newUser) {
    setUser(newUser);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

// Kisi bhi component me user ki jankari lene ka aasaan tarika
export function useAuth() {
  return useContext(AuthContext);
}

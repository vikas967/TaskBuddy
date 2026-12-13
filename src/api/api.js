// Yeh ek hi file hai jisme backend ke saare API calls hain.
// Login token localStorage se apne aap har request ke header me lag jata hai.

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://taskbuddy-backend-1.onrender.com/",
});

// Har request se pehle token header me lagao
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Agar token purana/galat ho gaya (401), to user ko login page par bhejo
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginCall = error.config && error.config.url && error.config.url.includes("/auth/login");
    if (error.response && error.response.status === 401 && !isLoginCall && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Backend se aaye error ko easy message me badalta hai
export function getErrorMessage(error) {
  if (error.response && error.response.data && error.response.data.message) {
    return error.response.data.message;
  }
  if (error.request) {
    return "Server se connect nahi ho paya. Check karein ki backend chal raha hai.";
  }
  return "Kuch galat ho gaya, dobara try karein.";
}

// Backend hamesha { success, message, data } bhejta hai, hum sirf "data" lautate hain
async function getData(request) {
  const response = await request;
  return response.data.data;
}

// ---------- Auth (login/signup/profile) ----------
export const signupUser = (body) => getData(api.post("/auth/signup", body)); // { name, email, password }
export const loginUser = (body) => getData(api.post("/auth/login", body)); // { email, password }
export const logoutUser = () => getData(api.post("/auth/logout"));
export const getMe = () => getData(api.get("/auth/me"));
export const updateProfile = (body) => getData(api.put("/auth/profile", body)); // { name, email, password }

// ---------- Tasks ----------
export const getTasks = (params) => getData(api.get("/tasks", { params })); // { search, status, priority }
export const getTaskStats = () => getData(api.get("/tasks/stats"));
export const getTask = (id) => getData(api.get(`/tasks/${id}`));
export const createTask = (body) => getData(api.post("/tasks", body));
export const updateTask = (id, body) => getData(api.put(`/tasks/${id}`, body));
export const deleteTask = (id) => getData(api.delete(`/tasks/${id}`));

// ---------- Admin ----------
export const getAllUsers = () => getData(api.get("/admin/users"));
export const changeUserRole = (id, role) => getData(api.put(`/admin/users/${id}/role`, { role }));
export const deleteUserById = (id) => getData(api.delete(`/admin/users/${id}`));

export default api;

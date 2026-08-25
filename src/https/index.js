import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true, // attach cookie with all requests
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// API Endpoints

// Auth
export const signUp = (data) => api.post("/auth/register", data);
export const login = (data) => api.post("/auth/login", data);
export const logout = () => api.post("/auth/logout");
export const getUserData = () => api.get("/auth");

// Table
export const addTable = (data) => api.post("/tables", data);
export const getTables = (status) => api.get("/tables", { params: { status } });

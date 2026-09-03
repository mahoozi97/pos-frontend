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
export const updateTable = ({ tableId, ...tableData }) =>
  api.put(`/tables/${tableId}`, tableData);

// payment
export const createOrder = (data) => api.post("/payment/create-order", data);
export const verifyPayment = (data) =>
  api.post("/payment/verify-payment", data);

// order
export const addOrder = (data) => api.post("/orders", data);
export const getOrders = (status) => api.get("/orders", { params: { status } });
export const updateOrderStatus = ({ orderId, orderStatus }) =>
  api.put(`/orders/${orderId}`, {orderStatus});

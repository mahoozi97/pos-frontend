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
export const getPayments = () => api.get("/payments");
export const createOrder = (data) => api.post("/payments/create-order", data);
export const verifyPayment = (data) =>
  api.post("/payments/verify-payment", data);

// order
export const addOrder = (data) => api.post("/orders", data);
export const getOrders = (status) => api.get("/orders", { params: { status } });
export const getOrderById = (orderId) => api.get(`/orders/${orderId}`);
export const updateOrderStatus = ({ orderId, orderStatus }) =>
  api.put(`/orders/${orderId}`, { orderStatus });

// category
export const addCategory = (data) => api.post("/categories", data);
export const getCategories = () => api.get("/categories");
export const updateCategory = (categoryId, data) =>
  api.put(`/categories/edit/${categoryId}`, data);
export const deleteCategory = (categoryId) =>
  api.delete(`/categories/delete/${categoryId}`);

// item
export const addItem = (data) => api.post("/items", data);
export const getItems = (categoryId) =>
  api.get("/items", { params: { categoryId } });
export const getItemsByCategory = (categoryId) =>
  api.get(`/items/${categoryId}`);
export const updateItem = (itemId, data) =>
  api.put(`/items/edit/${itemId}`, data);
export const deleteItem = (itemId) => api.delete(`/items/delete/${itemId}`);

import axios from "axios";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({ baseURL: API_BASE });

export const getProducts = (params = {}) => api.get("/products", { params });
export const getCategories = () => api.get("/products/categories");
export const getProduct = (id) => api.get(`/products/${id}`);
export const placeOrder = (orderData) => api.post("/orders", orderData);
export const getOrder = (id) => api.get(`/orders/${id}`);

export default api;

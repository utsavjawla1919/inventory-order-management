import api from "./api";

export const fetchOrders = (params = {}) => api.get("/orders", { params });
export const fetchOrder = (id) => api.get(`/orders/${id}`);
export const createOrder = (data) => api.post("/orders", data);
export const deleteOrder = (id) => api.delete(`/orders/${id}`);

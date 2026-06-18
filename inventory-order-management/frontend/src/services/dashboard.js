import api from "./api";

export const fetchDashboardSummary = (params = {}) => api.get("/dashboard/summary", { params });

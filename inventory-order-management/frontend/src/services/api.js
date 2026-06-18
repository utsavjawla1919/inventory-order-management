import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Normalize backend error payloads into a single readable string.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = "Something went wrong. Please try again.";
    const detail = error?.response?.data?.detail;

    if (typeof detail === "string") {
      message = detail;
    } else if (Array.isArray(detail)) {
      // FastAPI 422 validation errors
      message = detail
        .map((d) => {
          const field = Array.isArray(d.loc) ? d.loc[d.loc.length - 1] : "field";
          return `${field}: ${d.msg}`;
        })
        .join(" | ");
    } else if (error.message === "Network Error") {
      message = "Cannot reach the server. Please check your connection.";
    }

    return Promise.reject({ ...error, friendlyMessage: message });
  }
);

export default api;

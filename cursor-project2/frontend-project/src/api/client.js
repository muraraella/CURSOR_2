import axios from "axios";

function getApiBaseURL() {
  if (import.meta.env.DEV) return "/api";
  const backend = String(
    import.meta.env.VITE_API_URL || "http://localhost:5000"
  ).replace(/\/+$/, "");
  return `${backend}/api`;
}

const api = axios.create({
  baseURL: getApiBaseURL(),
  withCredentials: true,
});

export default api;

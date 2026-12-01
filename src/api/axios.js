import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const api = axios.create({
  baseURL: "https://skillink-backend-production.up.railway.app",
  headers: {
    "Content-Type": "application/json",
  },
});

// إرفاق accessToken تلقائياً مع كل طلب محمي
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
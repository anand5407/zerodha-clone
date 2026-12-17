import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "https://zerodha-clone-mn1r.onrender.com",
  withCredentials: true,
});

export default api;
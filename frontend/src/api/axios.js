import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5001/api"
});

// ✅ request interceptor
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// ✅ response interceptor (IMPORTANT for production)
api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            // token expired or invalid
            localStorage.clear();
            window.location.href = "/login";
        }
        return Promise.reject(err);
    }
);

export default api;
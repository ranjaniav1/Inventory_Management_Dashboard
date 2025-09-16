import axios from "axios"

const BASE_URL = "https://inventory-management-server-flax.vercel.app/api"
// const BASE_URL = "http://localhost:9000/api"

export const httpAxios = axios.create({
    baseURL: BASE_URL, withCredentials: true
})

httpAxios.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

httpAxios.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            toast.error("Session expired. Please login again.");
        }
        return Promise.reject(err);
    }
);
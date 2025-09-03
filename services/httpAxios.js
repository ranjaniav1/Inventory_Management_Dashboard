import axios from "axios"

const BASE_URL = "https://inventory-management-server-flax.vercel.app/api"

export const httpAxios = axios.create({
    baseURL: BASE_URL, withCredentials: true, timeOut: 5000
})
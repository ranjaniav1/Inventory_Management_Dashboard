import axios from "axios"

const BASE_URL = "https://inventory-management-server-flax.vercel.app/api"
// const BASE_URL = "http://localhost:9000/api"

export const httpAxios = axios.create({
    baseURL: BASE_URL, withCredentials: true
})
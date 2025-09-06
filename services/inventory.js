import { httpAxios } from "./httpAxios";

export async function getInventory() {
    try {
        const response = await httpAxios.get(`/overview`);
        return response.data.data;
    } catch (error) {
        console.error("Error in inventory:", error);
        throw error;
    }
}
import { httpAxios } from "./httpAxios";

// Create category
export async function createCategory(data) {
    try {
        const response = await httpAxios.post("/categories", data);
        return response.data;
    } catch (error) {
        console.error("Error in createCategory:", error);
        throw error;
    }
}

// Update category
export async function updateCategory(id, data) {
    try {
        const response = await httpAxios.put(`/categories/${id}`, data);
        return response.data;
    } catch (error) {
        console.error("Error in updateCategory:", error);
        throw error;
    }
}

// Delete category
export async function deleteCategory(id) {
    try {
        const response = await httpAxios.delete(`/categories/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error in deleteCategory:", error);
        throw error;
    }
}

// Get all categories (with pagination)
export async function getCategories(params = {}) {
    try {
        const response = await httpAxios.get("/categories", { params });
        return response.data;
    } catch (error) {
        console.error("Error in getCategories:", error);
        throw error;
    }
}

// Get single category
export async function getCategoryById(id) {
    try {
        const response = await httpAxios.get(`/categories/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error in getCategoryById:", error);
        throw error;
    }
}

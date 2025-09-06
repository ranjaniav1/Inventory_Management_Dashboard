import { httpAxios } from "./httpAxios";

// Create category
export async function createCategory(data) {
    try {
        const response = await httpAxios.post("/categories", data);
        return response.data.data;
    } catch (error) {
        console.error("Error in createCategory:", error);
        throw error;
    }
}

// Update category
export async function updateCategory(id, data) {
    try {
        const response = await httpAxios.patch(`/categories/${id}`, data);
        return response.data.data;
    } catch (error) {
        console.error("Error in updateCategory:", error);
        throw error;
    }
}

// Delete category
export async function deleteCategory(id) {
    try {
        const response = await httpAxios.delete(`/categories/${id}`);
        return response.data.data;
    } catch (error) {
        console.error("Error in deleteCategory:", error);
        throw error;
    }
}

// Get all categories (with pagination)
export async function getCategories({ page = 1, limit = 10 }) {
    try {
        const response = await httpAxios.get("/categories", {
            params: {
                page, limit
            }
        });
        return response.data.data;
    } catch (error) {
        console.error("Error in getCategories:", error);
        throw error;
    }
}

// Get single category
export async function getCategoryById(id) {
    try {
        const response = await httpAxios.get(`/categories/${id}`);
        return response.data.data;
    } catch (error) {
        console.error("Error in getCategoryById:", error);
        throw error;
    }
}

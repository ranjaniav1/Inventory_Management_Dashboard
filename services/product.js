import { httpAxios } from "./httpAxios";

export async function createProduct(data) {
  try {
    const res = await httpAxios.post("/products", data);
    return res.data.data;
  } catch (error) {
    console.error("Error creating product:", error);
    throw error;
  }
}

export async function updateProduct(id, data) {
  try {
    const res = await httpAxios.patch(`/products/${id}`, data);
    return res.data.data;
  } catch (error) {
    console.error("Error updating product:", error);
    throw error;
  }
}

export async function deleteProduct(id) {
  try {
    const res = await httpAxios.delete(`/products/${id}`);
    return res.data.data;
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
}

export async function getProducts({ page= 1, limit= 10 }) {
  try {
    const res = await httpAxios.get("/products", { params:{page,limit} });
    return res.data.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}

export async function getProductById(id) {
  try {
    const res = await httpAxios.get(`/products/${id}`);
    return res.data.data;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    throw error;
  }
}

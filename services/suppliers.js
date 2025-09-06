import { httpAxios } from "./httpAxios";

export async function createSupplier(data) {
  try {
    const res = await httpAxios.post("/suppliers", data);
    return res.data.data;
  } catch (error) {
    console.error("Error creating supplier:", error);
    throw error;
  }
}

export async function updateSupplier(id, data) {
  try {
    const res = await httpAxios.patch(`/suppliers/${id}`, data);
    return res.data.data;
  } catch (error) {
    console.error("Error updating supplier:", error);
    throw error;
  }
}

export async function deleteSupplier(id) {
  try {
    const res = await httpAxios.delete(`/suppliers/${id}`);
    return res.data.data;
  } catch (error) {
    console.error("Error deleting supplier:", error);
    throw error;
  }
}

export async function getSuppliers({ page= 1, limit=10 }) {
  try {
    const res = await httpAxios.get("/suppliers", { params:{page,limit} });
    return res.data.data;
  } catch (error) {
    console.error("Error fetching suppliers:", error);
    throw error;
  }
}

export async function getSupplierById(id) {
  try {
    const res = await httpAxios.get(`/suppliers/${id}`);
    return res.data.data;
  } catch (error) {
    console.error("Error fetching supplier by ID:", error);
    throw error;
  }
}

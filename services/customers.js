import { httpAxios } from "./httpAxios";

export async function createCustomer(data) {
  try {
    const response = await httpAxios.post("/customers", data);
    return response.data.data;
  } catch (error) {
    console.error("Error creating customer:", error);
    throw error; // rethrow so caller can handle it
  }
}

export async function updateCustomer(id, data) {
  try {
    const response = await httpAxios.patch(`/customers/${id}`, data);
    return response.data.data;
  } catch (error) {
    console.error(`Error updating customer with id ${id}:`, error);
    throw error;
  }
}

export async function deleteCustomer(id) {
  try {
    const response = await httpAxios.delete(`/customers/${id}`);
    return response.data.data;
  } catch (error) {
    console.error(`Error deleting customer with id ${id}:`, error);
    throw error;
  }
}

export async function getCustomers({ page=1, limit=10}) {
  try {
    const response = await httpAxios.get("/customers", {
      params: { page, limit }
    });
    console.log("customer",response)
    return response.data.data;
  } catch (error) {
    console.error("Error fetching customers:", error);
    throw error;
  }
}

export async function getCustomerById(id) {
  try {
    const response = await httpAxios.get(`/customers/${id}`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching customer with id ${id}:`, error);
    throw error;
  }
}
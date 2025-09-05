import httpAxios from "./httpAxios";

export async function createCustomer(data) {
  return (await httpAxios.post("/customers", data)).data;
}

export async function updateCustomer(id, data) {
  return (await httpAxios.put(`/customers/${id}`, data)).data;
}

export async function deleteCustomer(id) {
  return (await httpAxios.delete(`/customers/${id}`)).data;
}

export async function getCustomers(params = {}) {
  return (await httpAxios.get("/customers", { params })).data;
}

export async function getCustomerById(id) {
  return (await httpAxios.get(`/customers/${id}`)).data;
}

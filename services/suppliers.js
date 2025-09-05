import httpAxios from "./httpAxios";

export async function createSupplier(data) {
  return (await httpAxios.post("/suppliers", data)).data;
}

export async function updateSupplier(id, data) {
  return (await httpAxios.put(`/suppliers/${id}`, data)).data;
}

export async function deleteSupplier(id) {
  return (await httpAxios.delete(`/suppliers/${id}`)).data;
}

export async function getSuppliers(params = {}) {
  return (await httpAxios.get("/suppliers", { params })).data;
}

export async function getSupplierById(id) {
  return (await httpAxios.get(`/suppliers/${id}`)).data;
}

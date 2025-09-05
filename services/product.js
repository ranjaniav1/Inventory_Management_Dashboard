import httpAxios from "./httpAxios";

export async function createProduct(data) {
  return (await httpAxios.post("/products", data)).data;
}

export async function updateProduct(id, data) {
  return (await httpAxios.put(`/products/${id}`, data)).data;
}

export async function deleteProduct(id) {
  return (await httpAxios.delete(`/products/${id}`)).data;
}

export async function getProducts(params = {}) {
  return (await httpAxios.get("/products", { params })).data;
}

export async function getProductById(id) {
  return (await httpAxios.get(`/products/${id}`)).data;
}

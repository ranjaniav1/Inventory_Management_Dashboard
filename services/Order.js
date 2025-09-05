import httpAxios from "./httpAxios";

export async function createOrder(data) {
  return (await httpAxios.post("/orders", data)).data;
}

export async function updateOrderStatus(id, data) {
  return (await httpAxios.put(`/orders/${id}`, data)).data;
}

export async function deleteOrder(id) {
  return (await httpAxios.delete(`/orders/${id}`)).data;
}

export async function getOrders(params = {}) {
  return (await httpAxios.get("/orders", { params })).data;
}

export async function getOrderById(id) {
  return (await httpAxios.get(`/orders/${id}`)).data;
}

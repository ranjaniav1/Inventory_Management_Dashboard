import { httpAxios } from "./httpAxios";

export async function createOrder(data) {
  try {
    const res = await httpAxios.post("/orders", data);
    return res.data.data;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
}

export async function updateOrderStatus(id, data) {
  try {
    const res = await httpAxios.patch(`/orders/${id}`, data);
    return res.data.data;
  } catch (error) {
    console.error("Error updating order status:", error);
    throw error;
  }
}

export async function deleteOrder(id) {
  try {
    const res = await httpAxios.delete(`/orders/${id}`);
    return res.data.data;
  } catch (error) {
    console.error("Error deleting order:", error);
    throw error;
  }
}

export async function getOrders( {page= 1, limit= 10 }) {
  try {
    const res = await httpAxios.get("/orders", { params:{page,limit} });
    return res.data.data;
  } catch (error) {
    console.error("Error fetching orders:", error);
    throw error;
  }
}

export async function getOrderById(id) {
  try {
    const res = await httpAxios.get(`/orders/${id}`);
    return res.data.data;
  } catch (error) {
    console.error("Error fetching order by ID:", error);
    throw error;
  }
}

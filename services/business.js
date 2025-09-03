import { httpAxios } from "./httpAxios";

// ✅ create business
export async function CreateBusiness(businessData) {
  try {
    const response = await httpAxios.post("/business", businessData, {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error("Error in business create:", error);
    throw error;
  }
}
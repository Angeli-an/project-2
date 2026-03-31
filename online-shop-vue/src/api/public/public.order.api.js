import { http } from "../client.http";

export const getPublicOrders = async (url) => {
  try {
    const response = await http.get(url).catch(error => {
      throw error.response;
    });
    if (response.status === 200) {
      return response.data;
    }
  } catch (e) {
    throw e;
  }
};



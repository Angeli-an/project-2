// "BiAZikV9d76jI78wmv9_J5KZ2alwVPtnW8T"

import { http } from "../client.http";

const urlOrder = "/shop/orders";

export const createUserOrder = async (data) => {
  try {
    const url = urlOrder;

    const response = await http
      .post(url, data, {
        // headers: {
        //   "Content-Type": "multipart/form-data",
        // },
      })
      .catch((err) => {
        console.log(err);
        throw err.response.data;
      });

    // console.log(response);

    return true;
  } catch (err) {
    throw err;
  }
};

export const getUserOrders = async (id) => {
  try {
    const url = id ? `${urlOrder}/${id}` : urlOrder;
    const response = await http.get(url).catch((err) => {
      throw err.response;
    });
    return response.data;
  } catch (err) {
    throw err;
  }
};

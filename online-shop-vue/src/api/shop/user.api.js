import { useUserStore } from "@/stores/store.user";
import { http } from "../client.http";
import { AxiosError } from "axios";
import { checkAuth } from "../public/public.user.api";

const userUrl = "/shop/users";

export const userLogin = async (userData) => {
  let res;

  res = await http.post(`${userUrl}/login`, userData).catch((error) => {
    res = error.response;
    throw res;
  });
  return res.data.data.token;
};

export const userLogout = async () => {
  try {
    const user = useUserStore();
    await http.post(`${userUrl}/logout`, user.userData).catch((err) => {
      throw err;
    });

    return true;
  } catch {
    throw err.response;
  }
};

export const userRegister = async (userData) => {
  const response = await http.post(`${userUrl}`, userData).catch((err) => {
    throw err.response;
  });

  return response.status === 201;
};

export const userCheckAuth = async (token) => {
  try {
    const res = await checkAuth(`${userUrl}`, token).catch((err) => {
      throw err.response;
    });
    return res.data;
  } catch (e) {
    throw e;
  }
};

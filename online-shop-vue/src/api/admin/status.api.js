// "BiAZikV9d76jI78wmv9_J5KZ2alwVPtnW8T"

import { useUserStore } from "@/stores/store.user";
import { http } from "../client.http";
import { getPublicCategories } from "../public/public.category.api";

const urlStatuses = "/shop/admin/statuses";

export const createStatus = async (data) => {
  try {
    const response = await http.post(urlStatuses, data).catch(err => {
      throw err.response
    });
    return response.status === 201;
  } catch (e) {
    throw e;
  }

};

export const updateStatus = async (id, data) => {
  try {
    const response = await http.patch(`${urlStatuses}/${id}`, data).catch(err => {
      throw err.response
    });
    if (response.status === 200) {
      return true;
    }
  } catch (e) {
    throw e;
  }
  
};

export const getStatuses = async (id = null) => {
  try {
    const url = id ? `${urlStatuses}/${id}` : urlStatuses;    
    
    
    const response = await http.get(url).catch(err => {
      throw err.response
    });
    
    
    return response.data;
  } catch (e) {
    throw e;
  }
};

export const deleteStatus = async (id = null) => {
  try {
    const response = await http.delete(`${urlStatuses}/${id}`).catch(err => {
      throw err.response
    });;
    return response.status === 204;
  } catch (e) {
    throw e;
  }
};

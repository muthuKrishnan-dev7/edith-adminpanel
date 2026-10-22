import { api } from "../../../api/axiosClient";

export const addProduct = (data) => {
  const response = api.post("api/product/addproduct", data);
  return response;
};


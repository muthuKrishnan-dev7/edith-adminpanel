import { api } from "../../../api/axiosClient";

export const editProduct = (payload) =>
  api.patch("/api/product/editProduct", payload);

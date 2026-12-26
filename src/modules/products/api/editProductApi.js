import { api } from "../../../api/axiosClient";

export const editProduct = (payload) =>
  api.patch("/api/v1/admin/product/editProduct", payload);

import { api } from "../../../api/axiosClient";

export const getOptions = () => {
  const response = api.get("/api/v1/admin/product/form-options");
  return response;
};

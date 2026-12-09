import { api } from "../../../api/axiosClient";

export const register = (data) => {
  const response = api.post("/api/auth/seller/register", data);
  return response;
};

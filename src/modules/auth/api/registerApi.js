import { api } from "../../../api/axiosClient";

export const register = (data) => {
  const response = api.post("/api/auth/admin/register", data);
  return response;
};

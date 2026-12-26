import { api } from "../../../api/axiosClient";

export const login = (data) => {
  const response = api.post("api/v1/admin/auth/login", data);
  return response;
};

export const logout = () => {
  const response = api.post("api/v1/admin/auth/logout");
  return response;
};

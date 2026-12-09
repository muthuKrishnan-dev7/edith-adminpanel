import { api } from "../../../api/axiosClient";

export const login = (data) => {
  const response = api.post("api/auth/seller/login", data);
  return response;
};

export const logout = () => {
  const response = api.post("api/auth/seller/logout");
  return response;
};

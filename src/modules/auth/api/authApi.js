import { api } from "../../../api/axiosClient";

export const login = (data) => {
  const response = api.post("api/auth/admin/login", data);
  return response; // { message: "Login Successful", ... }
};
export const logout = () => {
  const response = api.post("api/auth/admin/logout");
  return response;
};

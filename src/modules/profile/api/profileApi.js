import { api } from "../../../api/axiosClient";

export const getSellerProfile = () => {
  const response = api.get("/api/auth/seller/getProfile");
  return response;
};

export const updateSellerProfile = (payload) => {
  const response = api.patch("/api/auth/seller/editProfile");
  return response;
};


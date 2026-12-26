import { api } from "../../../api/axiosClient";

export const getProducts = (page = 0, size = 20) => {
  const respone = api.get("/api/v1/admin/product/fetchProducts", {
    params: { page, size },
  });
  return respone;
};

export const getProductById = (productId) => {
  const response = api.get("/api/v1/admin/product/getProductById", {
    params: { productId },
  });
  return response;
};

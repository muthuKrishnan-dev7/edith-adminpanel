import { api } from "../../../api/axiosClient";

export const deleteVariant = (productId, variantId) => {
  return api.delete("/api/product/deleteVariant", {
    params: { productId, variantId },
  });
};

export const deleteProduct = (productId) => {
  return api.delete("/api/v1/admin/product/deleteProduct", {
    params: { productId },
  });
};

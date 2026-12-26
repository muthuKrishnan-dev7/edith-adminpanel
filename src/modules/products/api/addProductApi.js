// import { api } from "../../../api/axiosClient";

// export const addProduct = (payload) => {
//   const response = api.post("api/product/addProduct", payload);
//   return response;
// };

import { api } from "../../../api/axiosClient";

// formData = FormData object (product JSON + image files)
export const addProduct = (formData) => {
  return api.post("api/v1/admin/product/addProduct", formData, {
    // Browser will add the boundary automatically for FormData
    headers: { "Content-Type": "multipart/form-data" },
  });
};


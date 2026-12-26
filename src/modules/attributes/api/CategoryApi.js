import { api } from "../../../api/axiosClient";

export const getCategories = () => {
  const response = api.get("/api/v1/admin/category/getcategory");
  return response;
};

export const getCategoriesandSubcategory = () => {
  const response = api.get("/api/v1/admin/category/getcategory&subcategory");
  return response;
};

export const addSubCategory = (payload) => {
  const response = api.post(
    "/api/v1/admin/subcategory/addsubcategory",
    payload,
  );
  return response;
};

export const deleteSubcategory = (id) => {
  return api.delete("/api/v1/admin/subcategory/deletesubcategory", {
    params: { id },
  });
};

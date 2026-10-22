import { api } from "../../../api/axiosClient";

export const getCategories = () => {
  const response = api.get("/api/category/getcategory");
  return response;
};

export const getCategoriesandSubcategory = () => {
  const response = api.get("/api/category/getcategory&subcategory");
  return response;
};

export const addSubCategory = (payload) => {
  const response = api.post("/api/subcategory/addsubcategory", payload);
  return response;
};

export const deleteSubcategory = (id) => {
  return api.delete("/api/subcategory/deletesubcategory", {
    params: { id },
  });
};

import { api } from "../../../api/axiosClient";

export const addColor = (payload) => {
  const result = api.post("/api/v1/admin/color/add-color", payload);
  return result;
};

export const getColor = () => {
  const result = api.get("/api/v1/admin/color/get-color");
  return result;
};

export const deleteColor = (id) => {
  return api.delete("/api/v1/admin/color/delete-color", {
    params: { id },
  });
};

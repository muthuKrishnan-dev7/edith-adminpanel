import { api } from "../../../api/axiosClient";

export const addMaterial = (payload) => {
  const response = api.post("/api/v1/admin/material/add-material", payload);
  return response;
};

export const getMaterial = () => {
  const response = api.get("/api/v1/admin/material/get-material");
  return response;
};

export const deleteMaterial = (id) => {
  return api.delete("/api/v1/admin/material/delete-material", {
    params: { id },
  });
};

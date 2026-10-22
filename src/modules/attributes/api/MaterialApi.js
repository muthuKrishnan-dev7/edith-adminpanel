import { api } from "../../../api/axiosClient";

export const addMaterial = (payload) => {
  const response = api.post("/api/material/add-material", payload);
  return response;
};

export const getMaterial = () => {
  const response = api.get("/api/material/get-material");
  return response;
};

export const deleteMaterial = (id) => {
  return api.delete("/api/material/delete-material", {
    params: { id },
  });
};

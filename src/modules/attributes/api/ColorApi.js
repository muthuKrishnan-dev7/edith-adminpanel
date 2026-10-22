import { api } from "../../../api/axiosClient";

export const addColor = (payload) => {
  const result = api.post("/api/color/add-color", payload);
  return result;
};

export const getColor = () => {
  const result = api.get("/api/color/get-color");
  return result;
};

export const deleteColor = (id) => {
  return api.delete("/api/color/delete-color", {
    params: { id },
  });
};

export const errorText = (e) =>
  e?.response?.data?.message ?? "Something went wrong";

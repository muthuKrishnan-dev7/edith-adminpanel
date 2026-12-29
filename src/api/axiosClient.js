import axios from "axios";

// const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const BASE_URL = import.meta.env.DEV ? import.meta.env.VITE_API_BASE_URL : "/";

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-App": "admin",
  },
  withCredentials: true,
});

export const mediaApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/json",
    "X-App": "admin",
  },
  withCredentials: true,
});

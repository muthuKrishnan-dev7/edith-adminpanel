import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-App": "admin",
  },
  withCredentials: true,
});

export const mediaApi = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    Accept: "application/json",
    "X-App": "admin",
  },
  withCredentials: true,
});

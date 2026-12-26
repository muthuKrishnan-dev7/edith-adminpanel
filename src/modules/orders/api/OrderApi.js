import { api } from "../../../api/axiosClient";

const BASE = "/api/v1/admin/order";

export const getAllOrders = (lastId) =>
  api.get(`${BASE}/getAllorders`, { params: lastId ? { lastId } : {} });

export const getOrderById = (orderId) => api.get(`${BASE}/getOrder/${orderId}`);

export const updateOrderStatus = (id, status) =>
  api.patch(`${BASE}/${id}/status`, null, { params: { status } });

export const updateWhatsappStatus = (id, status) =>
  api.patch(`${BASE}/${id}/whatsapp-status`, null, { params: { status } });

export const getStoreDetails = () => api.get("/api/store/store-info");

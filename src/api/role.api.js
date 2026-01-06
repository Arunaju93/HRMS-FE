import api from "./axios";

export const getRoles = () => api.get("/api/roles/getall");
export const createRole = (data) => api.post("/api/roles/create", data);
export const updateRole = (id, data) => api.put(`/api/roles/update/${id}`, data);
export const deleteRole = (id) => api.delete(`/api/roles/delete/${id}`);
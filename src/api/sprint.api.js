import api from "./axios";

export const getSprints = () => api.get("/sprints");
export const createSprint = (data) => api.post("/sprints", data);
export const updateSprint = (id, data) => api.put(`/sprints/${id}`, data);
export const deleteSprint = (id) => api.delete(`/sprints/${id}`);
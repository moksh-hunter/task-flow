import api from "./client";

export const fetchTasks = (params) => api.get("/tasks", { params });
export const createTask = (payload) => api.post("/tasks", payload);
export const updateTask = (taskId, payload) => api.put(`/tasks/${taskId}`, payload);
export const deleteTask = (taskId) => api.delete(`/tasks/${taskId}`);
export const completeTask = (taskId, completed) =>
  api.patch(`/tasks/${taskId}/complete`, null, { params: { completed } });

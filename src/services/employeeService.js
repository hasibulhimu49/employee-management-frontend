import apiClient from "./apiClient";

export const getAllEmployees = () =>
  apiClient.get("/api/v1/employee");

export const getEmployeeById = (id) =>
  apiClient.get(`/api/v1/employee/${id}`);

export const createEmployee = (data) =>
  apiClient.post("/api/v1/employee", data);

export const updateEmployee = (id, data) =>
  apiClient.put(`/api/v1/employee/${id}`, data);

export const deleteEmployee = (id) =>
  apiClient.delete(`/api/v1/employee/${id}`);
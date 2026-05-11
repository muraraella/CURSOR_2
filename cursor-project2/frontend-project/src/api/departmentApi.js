import api from "./client";

export const createDepartment = (payload) => api.post("/departments", payload);
export const fetchDepartments = () => api.get("/departments");
export const seedDepartments = () => api.post("/seed-departments");

import api from "./client";

export const createSalary = (payload) => api.post("/salaries", payload);
export const fetchSalaries = () => api.get("/salaries");
export const updateSalary = (id, payload) => api.put(`/salaries/${id}`, payload);
export const deleteSalary = (id) => api.delete(`/salaries/${id}`);
export const fetchMonthlyReport = () => api.get("/salaries/monthly-report");
export const fetchEmployeesForSalary = () => api.get("/salaries/employees-for-salary");

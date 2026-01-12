import api from "./axios";

export const fetchDashboardStats = async () => {
  const { data } = await api.get("/admin/dashboard/stats");
  console.log("Dashboard API response:", data);
  return data.data;
};
export const fetchPatientStats = async () => {
  const { data } = await api.get("/admin/patients");
  console.log("Patients API response:", data);
  return data.data;
};

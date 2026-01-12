import axios from "axios";
import useAuthStore from "../../src/Store/auth.store";

const APP_BASE_URL = "https://stagingapi.iprescribe.online/api/v1"
const api = axios.create({
  baseURL: APP_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  const tokenType = localStorage.getItem("tokenType") || "Bearer";

  if (token) {
    config.headers.Authorization = `${tokenType} ${token}`;
  }

  console.log("Attaching token:", token); // should now show actual token
  return config;
});




// api.interceptors.response.use(
//   (res) => res,
//   (error) => {
//     if (error.response?.status === 401) {
//       useAuthStore.getState().logout();
//     }
//     return Promise.reject(error);
//   }
// );

export default api;

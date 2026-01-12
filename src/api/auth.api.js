import api from "./axios";

export const loginAdmin = async (payload) => {
  try {
    const response = await api.post("/auth/login", payload);
    console.log("Login response:", response.data);

    // destructure token, user, tokenType from API response
    const { token, tokenType = "Bearer", user } = response.data.data;

    // save the API response to localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("tokenType", tokenType);
    localStorage.setItem("user", JSON.stringify(user));

    return response.data;
  } catch (err) {
    console.error("Login failed:", err);
    throw err;
  }
};

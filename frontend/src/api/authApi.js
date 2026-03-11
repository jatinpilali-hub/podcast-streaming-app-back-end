import api from "./axios";

export const registerUser = async (userData) => {
  return await api.post("/auth/register", userData);
};

export const loginUser = async (loginData) => {
  return await api.post("/auth/login", loginData);
};

export const getMyProfile = async () => {
  return await api.get("/users/profile");
};
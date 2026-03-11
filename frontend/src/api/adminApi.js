import api from "./axios";

// Get all users
export const getAllUsers = async () => {
  return await api.get("/admin/users");
};

// Get all podcasts for admin
export const getAllAdminPodcasts = async () => {
  return await api.get("/admin/podcasts");
};

// Admin delete podcast
export const adminDeletePodcast = async (id) => {
  return await api.delete(`/admin/podcasts/${id}`);
};
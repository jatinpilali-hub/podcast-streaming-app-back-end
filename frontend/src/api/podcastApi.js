import api from "./axios";

export const getAllPodcasts = async () => {
  return await api.get("/podcasts");
};

export const getPodcastById = async (id) => {
  return await api.get(`/podcasts/${id}`);
};

export const uploadPodcast = async (formData) => {
  return await api.post("/podcasts/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const deletePodcast = async (id) => {
  return await api.delete(`/podcasts/${id}`);
};

export const getMyPodcasts = async () => {
  return await api.get("/users/podcasts");
};

export const updatePodcast = async (id, formData) => {
  return await api.put(`/podcasts/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const incrementPodcastView = async (id) => {
  return await api.put(`/podcasts/${id}/view`);
};

export const togglePodcastLike = async (id) => {
  return await api.put(`/podcasts/${id}/like`);
};
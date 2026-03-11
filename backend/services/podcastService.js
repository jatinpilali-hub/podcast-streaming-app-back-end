const Podcast = require("../models/Podcast");

// Create podcast
const createPodcastService = async (data) => {
  const podcast = await Podcast.create(data);
  return podcast;
};

// Get all podcasts
const getAllPodcastsService = async () => {
  const podcasts = await Podcast.find()
    .populate("uploadedBy", "name channelName");

  return podcasts;
};

// Get single podcast
const getPodcastByIdService = async (id) => {
  const podcast = await Podcast.findById(id)
    .populate("uploadedBy", "name channelName");

  return podcast;
};

// Delete podcast
const deletePodcastService = async (id) => {
  const podcast = await Podcast.findByIdAndDelete(id);
  return podcast;
};

module.exports = {
  createPodcastService,
  getAllPodcastsService,
  getPodcastByIdService,
  deletePodcastService
};
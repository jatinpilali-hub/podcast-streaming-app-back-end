const Podcast = require("../models/Podcast");
const User = require("../models/User");

// GET ALL USERS
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.json(users);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL PODCASTS
exports.getAllPodcasts = async (req, res) => {
  try {
    const podcasts = await Podcast.find()
      .populate("uploadedBy", "name email channelName");

    res.json(podcasts);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADMIN DELETE PODCAST
exports.adminDeletePodcast = async (req, res) => {
  try {
    const podcast = await Podcast.findById(req.params.id);

    if (!podcast) {
      return res.status(404).json({
        message: "Podcast not found"
      });
    }

    await podcast.deleteOne();

    res.json({
      message: "Podcast deleted by admin"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const Podcast = require("../models/Podcast");
const User = require("../models/User");

// GET USER PROFILE
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    res.json(user);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET USER PODCASTS
exports.getUserPodcasts = async (req, res) => {
  try {
    const podcasts = await Podcast.find({
      uploadedBy: req.user.id
    });

    res.json(podcasts);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
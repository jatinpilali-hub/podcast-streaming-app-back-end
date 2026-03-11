const Podcast = require("../models/Podcast");
const Like = require("../models/Like");

// GET ALL PODCASTS
exports.getPodcasts = async (req, res) => {
  try {
    const podcasts = await Podcast.find().populate("uploadedBy", "name channelName");
    res.json(podcasts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET SINGLE PODCAST
exports.getPodcast = async (req, res) => {
  try {
    const podcast = await Podcast.findById(req.params.id).populate(
      "uploadedBy",
      "name channelName"
    );

    if (!podcast) {
      return res.status(404).json({ message: "Podcast not found" });
    }

    res.json(podcast);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CREATE PODCAST
exports.createPodcast = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!req.files || !req.files.thumbnail || !req.files.video) {
      return res.status(400).json({ message: "Thumbnail and video are required" });
    }

    const thumbnailPath =
      "/" + req.files.thumbnail[0].path.replace(/\\/g, "/");
    const videoPath =
      "/" + req.files.video[0].path.replace(/\\/g, "/");

    const podcast = await Podcast.create({
      title,
      description,
      thumbnail: thumbnailPath,
      videoUrl: videoPath,
      uploadedBy: req.user._id,
      views: 0,
      likesCount: 0,
    });

    res.status(201).json({
      message: "Podcast uploaded successfully",
      podcast,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE PODCAST
exports.deletePodcast = async (req, res) => {
  try {
    const podcast = await Podcast.findById(req.params.id);

    if (!podcast) {
      return res.status(404).json({ message: "Podcast not found" });
    }

    if (
      podcast.uploadedBy.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await podcast.deleteOne();
    await Like.deleteMany({ podcast: req.params.id });

    res.json({ message: "Podcast deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE PODCAST
exports.updatePodcast = async (req, res) => {
  try {
    const podcast = await Podcast.findById(req.params.id);

    if (!podcast) {
      return res.status(404).json({ message: "Podcast not found" });
    }

    if (
      podcast.uploadedBy.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    podcast.title = req.body.title || podcast.title;
    podcast.description = req.body.description || podcast.description;

    if (req.files?.thumbnail) {
      podcast.thumbnail =
        "/" + req.files.thumbnail[0].path.replace(/\\/g, "/");
    }

    if (req.files?.video) {
      podcast.videoUrl =
        "/" + req.files.video[0].path.replace(/\\/g, "/");
    }

    await podcast.save();

    res.json({
      message: "Podcast updated successfully",
      podcast,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// INCREMENT VIEWS
exports.incrementViews = async (req, res) => {
  try {
    const podcast = await Podcast.findById(req.params.id);

    if (!podcast) {
      return res.status(404).json({ message: "Podcast not found" });
    }

    podcast.views += 1;
    await podcast.save();

    res.json({
      message: "View counted",
      views: podcast.views,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LIKE / UNLIKE PODCAST
exports.toggleLikePodcast = async (req, res) => {
  try {
    const podcastId = req.params.id;
    const userId = req.user._id;

    const podcast = await Podcast.findById(podcastId);

    if (!podcast) {
      return res.status(404).json({ message: "Podcast not found" });
    }

    const existingLike = await Like.findOne({
      podcast: podcastId,
      user: userId,
    });

    if (existingLike) {
      await existingLike.deleteOne();
      podcast.likesCount = Math.max(0, podcast.likesCount - 1);
      await podcast.save();

      return res.json({
        message: "Podcast unliked",
        liked: false,
        likesCount: podcast.likesCount,
      });
    }

    await Like.create({
      podcast: podcastId,
      user: userId,
    });

    podcast.likesCount += 1;
    await podcast.save();

    res.json({
      message: "Podcast liked",
      liked: true,
      likesCount: podcast.likesCount,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
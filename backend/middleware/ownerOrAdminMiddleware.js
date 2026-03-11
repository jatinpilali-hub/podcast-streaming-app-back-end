const Podcast = require("../models/Podcast");

const ownerOrAdminMiddleware = async (req, res, next) => {
  try {

    const podcast = await Podcast.findById(req.params.id);

    if (!podcast) {
      return res.status(404).json({ message: "Podcast not found" });
    }

    if (
      podcast.uploadedBy.toString() === req.user.id ||
      req.user.role === "admin"
    ) {
      return next();
    }

    return res.status(403).json({
      message: "Only owner or admin can perform this action"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = ownerOrAdminMiddleware;
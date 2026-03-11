const express = require("express");
const router = express.Router();

const {
  getPodcasts,
  getPodcast,
  createPodcast,
  deletePodcast,
  updatePodcast,
  incrementViews,
  toggleLikePodcast,
} = require("../controllers/podcastController");

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get("/", getPodcasts);
router.get("/:id", getPodcast);

router.post(
  "/upload",
  authMiddleware,
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  createPodcast
);

router.put(
  "/:id",
  authMiddleware,
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  updatePodcast
);

router.delete("/:id", authMiddleware, deletePodcast);

// view count
router.put("/:id/view", incrementViews);

// like / unlike
router.put("/:id/like", authMiddleware, toggleLikePodcast);

module.exports = router;
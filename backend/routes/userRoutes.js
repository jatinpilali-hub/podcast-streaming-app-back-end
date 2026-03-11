const express = require("express");
const router = express.Router();

const {
  getProfile,
  getUserPodcasts
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");

// Get user profile
router.get("/profile", authMiddleware, getProfile);

// Get podcasts uploaded by user
router.get("/podcasts", authMiddleware, getUserPodcasts);

module.exports = router;
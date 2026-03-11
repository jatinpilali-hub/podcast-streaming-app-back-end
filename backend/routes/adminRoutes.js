const express = require("express");
const router = express.Router();

const {
  getUsers,
  getAllPodcasts,
  adminDeletePodcast
} = require("../controllers/adminController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Get all users
router.get(
  "/users",
  authMiddleware,
  roleMiddleware("admin"),
  getUsers
);

// Get all podcasts
router.get(
  "/podcasts",
  authMiddleware,
  roleMiddleware("admin"),
  getAllPodcasts
);

// Delete podcast
router.delete(
  "/podcasts/:id",
  authMiddleware,
  roleMiddleware("admin"),
  adminDeletePodcast
);

module.exports = router;
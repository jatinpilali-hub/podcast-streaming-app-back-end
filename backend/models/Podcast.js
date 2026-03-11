const mongoose = require("mongoose");

const podcastSchema = new mongoose.Schema(
{
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  thumbnail: {
    type: String
  },

  videoUrl: {
    type: String
  },

  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  views: {
    type: Number,
    default: 0
  },

  likesCount: {
    type: Number,
    default: 0
  }
},
{ timestamps: true }
);

module.exports = mongoose.model("Podcast", podcastSchema);
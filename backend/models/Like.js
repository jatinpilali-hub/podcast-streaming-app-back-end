const mongoose = require("mongoose");

const likeSchema = new mongoose.Schema(
  {
    podcast: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Podcast",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

likeSchema.index({ podcast: 1, user: 1 }, { unique: true });

module.exports = mongoose.model("Like", likeSchema);
import mongoose from "mongoose";

const downloadSchema = new mongoose.Schema(
{
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  songId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Song"
  },

  downloadedAt: {
    type: Date,
    default: Date.now
  }
});

    const download = mongoose.model("Download", downloadSchema);
    export default download;
import mongoose from "mongoose";

const likeSchema = new mongoose.Schema(
{
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  songId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Song"
  },

  playlistId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Playlist"
  }
},
{ timestamps: true }
);

const like = mongoose.model("Like", likeSchema);

export default like;
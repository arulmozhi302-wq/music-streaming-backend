import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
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
  },

  commentText: {
    type: String,
    required: true
  }
},
{ timestamps: true }
);

    const comment = mongoose.model("Comment", commentSchema);
    export default comment;
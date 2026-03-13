import mongoose from "mongoose";

const playlistSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  coverImage: {
    type: String
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  songs: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Song"
    }
  ],

  likesCount: {
    type: Number,
    default: 0
  },

  isPublic: {
    type: Boolean,
    default: true
  }
},
{ timestamps: true }
);

const playlist = mongoose.model("Playlist", playlistSchema);

export default playlist;
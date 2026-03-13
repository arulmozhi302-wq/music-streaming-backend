import mongoose from "mongoose";

const songSchema = new mongoose.Schema(
{
  title: {
    type: String,
    required: true
  },

  artist: {
    type: String,
    required: true
  },

  album: {
    type: String
  },

  movieName: {
    type: String
  },

  genre: {
    type: String
  },

  duration: {
    type: Number
  },

  audioUrl: {
    type: String,
    required: true
  },

  coverImage: {
    type: String
  },

  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  likesCount: {
    type: Number,
    default: 0
  },

  playCount: {
    type: Number,
    default: 0
  }
},
{ timestamps: true }
);

const Song = mongoose.model("Song", songSchema);

export default Song;
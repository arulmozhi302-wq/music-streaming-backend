import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
{
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  songId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Song"
  },

  playedAt: {
    type: Date,
    default: Date.now
  }
});

const history = mongoose.model("History", historySchema);

export default history;
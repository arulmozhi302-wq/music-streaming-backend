import express from "express";
import {
createPlaylist,
addSongToPlaylist,
getPlaylists
} from "../controllers/playlistController.js";

const router = express.Router();

// Create playlist
router.post("/create", createPlaylist);

// Add song to playlist
router.post("/add-song", addSongToPlaylist);

// Get playlists
router.get("/", getPlaylists);

export default router;
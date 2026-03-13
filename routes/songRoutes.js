import express from "express";
import {
addSong,
getAllSongs,
searchSong,
streamSong
} from "../controllers/songController.js";

const router = express.Router();

// Add song
router.post("/add", addSong);

// Get all songs
router.get("/", getAllSongs);

// Search songs
router.get("/search", searchSong);

// Stream song
router.get("/stream/:id", streamSong);

export default router;
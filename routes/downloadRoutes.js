import express from "express";
import { downloadSong, getUserDownloads } from "../controllers/downloadController.js";

const router = express.Router();

// Download song
router.post("/", downloadSong);
router.get("/:userId", getUserDownloads);

export default router;
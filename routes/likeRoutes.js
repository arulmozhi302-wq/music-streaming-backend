import express from "express";
import { likeSong } from "../controllers/likeController.js";

const router = express.Router();

// Like song
router.post("/", likeSong);

export default router;
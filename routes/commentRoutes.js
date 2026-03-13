import express from "express";
import {
addComment,
getComments
} from "../controllers/commentController.js";

const router = express.Router();

// Add comment
router.post("/add", addComment);

// Get comments
router.get("/", getComments);

export default router;
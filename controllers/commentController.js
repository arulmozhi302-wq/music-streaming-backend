import Comment from "../models/Comment.js";

// Add Comment
export const addComment = async (req, res) => {

try {

const comment = new Comment(req.body);

await comment.save();

res.json({
message: "Comment added",
comment
});

} catch (error) {
res.status(500).json({ error: error.message });
}

};

// Get Comments
export const getComments = async (req, res) => {

try {

const comments = await Comment.find().populate("userId");

res.json(comments);

} catch (error) {
res.status(500).json({ error: error.message });
}

};
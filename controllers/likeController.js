import Like from "../models/Like.js";

export const likeSong = async (req, res) => {

try {

const like = new Like(req.body);

await like.save();

res.json({
message: "Song liked",
like
});

} catch (error) {
res.status(500).json({ error: error.message });
}

};
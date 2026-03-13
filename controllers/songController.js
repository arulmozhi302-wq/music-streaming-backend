import Song from "../models/Song.js";

// Add Song
export const addSong = async (req, res) => {

try {

const song = new Song(req.body);

await song.save();

res.status(201).json({
message: "Song added successfully",
song
});

} catch (error) {
res.status(500).json({ error: error.message });
}

};

// Get All Songs
export const getAllSongs = async (req, res) => {

try {

const page = parseInt(req.query.page) || 1;
const limit = 10;

const songs = await Song.find()
.skip((page - 1) * limit)
.limit(limit);

res.json(songs);

} catch (error) {
res.status(500).json({ error: error.message });
}

};

// Search Songs
export const searchSong = async (req, res) => {

try {

const keyword = req.query.keyword;

const songs = await Song.find({
$or: [
{ title: { $regex: keyword, $options: "i" } },
{ artist: { $regex: keyword, $options: "i" } },
{ album: { $regex: keyword, $options: "i" } },
{ movieName: { $regex: keyword, $options: "i" } }
]
});

res.json(songs);

} catch (error) {
res.status(500).json({ error: error.message });
}

};

// Stream Song
export const streamSong = async (req, res) => {

try {

const song = await Song.findById(req.params.id);

res.json({
message: "Streaming song",
audioUrl: song.audioUrl
});

} catch (error) {
res.status(500).json({ error: error.message });
}

};
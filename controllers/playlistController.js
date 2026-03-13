import Playlist from "../models/Playlist.js";

// Create Playlist
export const createPlaylist = async (req, res) => {

try {

const playlist = new Playlist(req.body);

await playlist.save();

res.json({
message: "Playlist created",
playlist
});

} catch (error) {
res.status(500).json({ error: error.message });
}

};

// Add Song to Playlist
export const addSongToPlaylist = async (req, res) => {

try {

const { playlistId, songId } = req.body;

const playlist = await Playlist.findById(playlistId);

playlist.songs.push(songId);

await playlist.save();

res.json({
message: "Song added to playlist",
playlist
});

} catch (error) {
res.status(500).json({ error: error.message });
}

};

// Get Playlists
export const getPlaylists = async (req, res) => {

try {

const playlists = await Playlist.find().populate("songs");

res.json(playlists);

} catch (error) {
res.status(500).json({ error: error.message });
}

};
import Download from "../models/Download.js";

export const downloadSong = async (req, res) => {

try {

const download = new Download(req.body);

await download.save();

res.json({
message: "Song downloaded",
download
});

} catch (error) {
res.status(500).json({ error: error.message });
}

};

export const getUserDownloads = async (req, res) => {

try {

const downloads = await Download.find({ userId: req.params.userId })
.populate("songId");

res.json(downloads);

} catch (error) {

res.status(500).json({ error: error.message });

}

};
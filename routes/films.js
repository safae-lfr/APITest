const express = require("express");
const Film = require("../models/Film");
const router = express.Router();

router.post("/", async (req, res) => {
  const film = await Film.create(req.body);
  res.json(film);
});

router.get("/", async (req, res) => {
  const films = await Film.find();
  res.json(films);
});
router.delete("/:id", async (req, res) => {
  try {
    await Film.findByIdAndDelete(req.params.id);
    res.json({ message: "Film deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;

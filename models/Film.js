const mongoose = require("mongoose");

const filmSchema = new mongoose.Schema({
  title: String,
  description: String,
  year: Number
});

module.exports = mongoose.model("Film", filmSchema);

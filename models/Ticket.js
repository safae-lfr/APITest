const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  userName: String,
  filmTitle: String,
  seat: String
});

module.exports = mongoose.model("Ticket", ticketSchema);

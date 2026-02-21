const express = require("express");
const Ticket = require("../models/Ticket");
const router = express.Router();

// create ticket
router.post("/", async (req, res) => {
  const ticket = await Ticket.create(req.body);
  res.json(ticket);
});

// get tickets
router.get("/", async (req, res) => {
  const tickets = await Ticket.find();
  res.json(tickets);
});

module.exports = router;

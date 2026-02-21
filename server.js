const ENX = process.env.NODE_ENV || "development";
console.log("process.env.NODE_ENV", process.env.NODE_ENV);
console.log("env=", ENX);
const pathc = ".env." + ENX;
console.log("pathc=", pathc);
//require("dotenv").config({ path: `.env.${path}` });
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env.development") });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); // Add cors

//require("dotenv").config();

if (process.env.NODE_ENV === "development") {
  console.log("Running in development mode");
}

const app = express();

// Middleware
app.use(cors()); // Allow all origins (for dev)
app.use(express.json());

// MongoDB connection
mongoose
  /*.connect("mongodb://127.0.0.1:27017/cinema", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })*/
  .connect(`${process.env.MONGO_URI}`)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Routes
const filmRoutes = require("./routes/films");
const ticketRoutes = require("./routes/tickets");

app.use("/api/films", filmRoutes); // all film routes prefixed with /api/films
app.use("/api/tickets", ticketRoutes); // ticket routes prefixed with /api/tickets

// Remove duplicate: const filmsRouter = require("./routes/films");
// app.use("/films", filmsRouter);  ← Not needed

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("DB-IP:", process.env.DB_IP);

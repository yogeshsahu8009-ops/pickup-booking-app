const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serve website

const FILE = "bookings.json";

function getBookings() {
  if (!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE));
}

function saveBookings(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

// API
app.get("/bookings", (req, res) => {
  res.json(getBookings());
});

app.post("/book", (req, res) => {
  const { date, name, phone } = req.body;

  const bookings = getBookings();

  if (bookings.find(b => b.date === date)) {
    return res.json({ success: false, message: "Already booked ❌" });
  }

  bookings.push({ date, name, phone });
  saveBookings(bookings);

  res.json({ success: true, message: "Booking successful ✅" });
});

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
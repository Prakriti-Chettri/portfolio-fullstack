const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to Local MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("Mongo Error:", err));

// Create Schema
const MessageSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
});

const Message = mongoose.model("Message", MessageSchema);

// Test route
app.get("/", (req, res) => {
  res.send("Backend running successfully!");
});

// Save contact message
app.post("/contact", async (req, res) => {
  try {
    const newMessage = await Message.create(req.body);
    res.json({ success: true, data: newMessage });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// View all messages
app.get("/messages", async (req, res) => {
  const messages = await Message.find();
  res.json(messages);
});

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

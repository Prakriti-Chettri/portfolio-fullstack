const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/portfolioDB")
  .then(async () => {
    console.log("Mongo Connected for test");

    const messageSchema = new mongoose.Schema({
      name: String,
      email: String,
      message: String
    });

    const Message = mongoose.model("Message", messageSchema);

    // Add a test message
    const msg = await Message.create({
      name: "Test User",
      email: "test@example.com",
      message: "Hello! This is a test."
    });

    console.log("Message saved:", msg);

    process.exit();
  })
  .catch(err => console.log(err));
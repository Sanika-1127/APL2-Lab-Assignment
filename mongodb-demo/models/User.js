const mongoose = require("mongoose");

// Define a schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  age: Number,
});

// Create a model
const User = mongoose.model("User", userSchema);

module.exports = User;

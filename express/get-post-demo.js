// get-post-demo.js

const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON body
app.use(express.json());

// ---------------------
// 1️⃣ GET request - Home
// ---------------------
app.get("/", (req, res) => {
  res.send("<h1>Welcome to Express.js GET & POST Demo!</h1>");
});

// ---------------------
// 2️⃣ GET request with query parameters
// Example: http://localhost:3000/greet?name=Sanika
// ---------------------
app.get("/greet", (req, res) => {
  const name = req.query.name || "Guest";
  res.send(`<h2>Hello, ${name}! This is a GET request with query parameters.</h2>`);
});

// ---------------------
// 3️⃣ GET request with route parameters
// Example: http://localhost:3000/user/Sanika
// ---------------------
app.get("/user/:username", (req, res) => {
  const username = req.params.username;
  res.send(`<h2>Hello, ${username}! This is a GET request with route parameters.</h2>`);
});

// ---------------------
// 4️⃣ POST request
// Example: Use Postman or curl to send JSON
// ---------------------
app.post("/submit", (req, res) => {
  const { name, email } = req.body;
  res.send({
    message: "POST request received successfully!",
    receivedData: { name, email },
  });
});

// ---------------------
// Start the server
// ---------------------
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// express-demo.js

// 1️⃣ Import express
const express = require("express");

// 2️⃣ Create an Express app
const app = express();
const PORT = 3000;

// 3️⃣ Middleware to parse JSON body
app.use(express.json());

// 4️⃣ GET request
app.get("/", (req, res) => {
  res.send("<h1>Welcome to Express.js Request & Response Demo!</h1>");
});

// 5️⃣ GET request with query parameters
// Example: http://localhost:3000/greet?name=Sanika
app.get("/greet", (req, res) => {
  const name = req.query.name || "Guest";
  res.send(`<h2>Hello, ${name}! This is a GET request with query parameters.</h2>`);
});

// 6️⃣ GET request with route parameters
// Example: http://localhost:3000/user/Sanika
app.get("/user/:username", (req, res) => {
  const username = req.params.username;
  res.send(`<h2>Hello, ${username}! This is a GET request with route parameters.</h2>`);
});

// 7️⃣ POST request
app.post("/submit", (req, res) => {
  const data = req.body;
  res.send({
    message: "POST request received successfully!",
    yourData: data,
  });
});

// 8️⃣ Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

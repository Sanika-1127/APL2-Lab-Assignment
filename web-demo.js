// web-demo.js

// 1️⃣ Import the http module
const http = require("http");

// 2️⃣ Define server port
const PORT = 3000;

// 3️⃣ Create the server
const server = http.createServer((req, res) => {
  // Set the response header
  res.writeHead(200, { "Content-Type": "text/html" });

  // Respond differently based on URL
  if (req.url === "/") {
    res.write("<h1>Welcome to Node.js Web Module Demo!</h1>");
    res.write("<p>This is the Home Page.</p>");
  } else if (req.url === "/about") {
    res.write("<h1>About Page</h1>");
    res.write("<p>This is a demo web server using Node.js http module.</p>");
  } else {
    res.write("<h1>404 Not Found</h1>");
    res.write("<p>The page you requested does not exist.</p>");
  }

  res.end(); // End the response
});

// 4️⃣ Start the server
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

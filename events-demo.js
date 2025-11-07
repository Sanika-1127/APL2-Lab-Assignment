// events-demo.js

// Step 1: Import EventEmitter
const EventEmitter = require("events");

// Step 2: Create an EventEmitter instance
const myEmitter = new EventEmitter();

// Step 3: Define an event listener
myEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}! Welcome to Node.js Events demonstration!`);
});

// Another event listener for a different event
myEmitter.on("bye", (name) => {
  console.log(`Goodbye, ${name}! See you next time.`);
});

// Step 4: Emit events
console.log("Processing events...");
myEmitter.emit("greet", "Sanika");
myEmitter.emit("bye", "Sanika");

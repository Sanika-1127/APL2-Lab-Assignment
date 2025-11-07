// console-app/fileHandler.js
const fs = require('fs');
const readline = require('readline');
const filePath = './input.txt';

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to read the file
function readFile() {
  if (fs.existsSync(filePath)) {
    fs.readFile(filePath, 'utf-8', (err, data) => {
      if (err) {
        console.error("Error reading the file:", err);
      } else {
        console.log("\n===== File Contents =====");
        console.log(data);
        console.log("=========================\n");
      }
      askAction(); // Ask user for next action
    });
  } else {
    console.warn("File does not exist yet. It will be created on write.");
    askAction();
  }
}

// Function to write to the file
function writeFile() {
  rl.question('Enter text to write to the file: ', (input) => {
    fs.appendFile(filePath, input + '\n', (err) => {
      if (err) {
        console.error("Error writing to file:", err);
      } else {
        console.log("Text added successfully!");
      }
      askAction(); // Ask user for next action
    });
  });
}

// Ask user for action
function askAction() {
  console.log("Choose an action:");
  console.log("1. Read File");
  console.log("2. Write to File");
  console.log("3. Exit");

  rl.question('Enter your choice (1-3): ', (choice) => {
    switch (choice) {
      case '1':
        readFile();
        break;
      case '2':
        writeFile();
        break;
      case '3':
        console.log("Exiting program...");
        rl.close();
        break;
      default:
        console.warn("Invalid choice! Please enter 1, 2, or 3.");
        askAction();
    }
  });
}

// Start program
console.log("===== Welcome to File Handler App =====");
askAction();

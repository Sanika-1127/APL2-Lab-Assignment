// fs-demo.js

const fs = require("fs");
const fileName = "demo.txt";

// 1️⃣ Write to a file
fs.writeFile(fileName, "Hello, this is a Node.js File System demo!", (err) => {
  if (err) throw err;
  console.log("File created and data written successfully.");

  // 2️⃣ Read the file
  fs.readFile(fileName, "utf8", (err, data) => {
    if (err) throw err;
    console.log("Reading file content:");
    console.log(data);

    // 3️⃣ Append to the file
    fs.appendFile(fileName, "\nAppended this line to the file.", (err) => {
      if (err) throw err;
      console.log("Data appended successfully.");

      // 4️⃣ Read again to see appended content
      fs.readFile(fileName, "utf8", (err, newData) => {
        if (err) throw err;
        console.log("Updated file content:");
        console.log(newData);

        // 5️⃣ Delete the file
        fs.unlink(fileName, (err) => {
          if (err) throw err;
          console.log("File deleted successfully.");
        });
      });
    });
  });
});

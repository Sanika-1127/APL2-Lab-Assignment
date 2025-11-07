function greetUser(name, callback) {
    console.log("Processing your request...");
    setTimeout(() => { 
        console.log(`Hello, ${name}!`);
        callback(); 
    }, 2000);
}

function afterGreeting() {
    console.log("Welcome to Node.js Callback demonstration!");
}

greetUser("Sanika", afterGreeting);
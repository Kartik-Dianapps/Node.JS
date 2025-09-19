// Modules in Node.js
// A module in Node.js is just a file that contains some code — usually a set of functions or variables — that you can reuse in other parts of your program.

/*
Why use modules?

.Organized Code
Instead of putting all your code in one big file, you can split it into smaller files (modules). Each module handles one thing — like user login, database work, etc.

.Reusable Code
Once you write a module, you can use it in many places. No need to copy-paste code again and again.

.Private Variables
Variables and functions inside a module stay inside it unless you choose to export them. This avoids messing with global variables.

.Easier to Understand
Smaller, focused modules are easier to read, test, and maintain.

*/

// Node.js supports two module systems: CommonJS (traditional) and ES Modules (ECMAScript modules).
// Node.js uses CommonJS modules by default

// Node.js provides some built in modules like fs,os,http and etc
// To use any built-in module, use the require() function:
// example
// const http = require("http");


// Creating and Exporting the modules using Common Js Module
const greet = ()=>{
    console.log("Hello Everyone...");
}

const getCurrentTime = ()=>{
    console.log(Date.now().toLocaleString());
}

// Methods to export fns

// Method 1 
exports.greeting = greet;
exports.getCurrentTime = getCurrentTime;

// Method 2
// module.exports = {greet,getCurrentTime}

// What if we want to export a single item then
// module.exports = greet;

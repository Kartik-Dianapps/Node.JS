// Global Object
// The Global Objects in the Node.js are accessible from anywhere in the application 
// without needing to require or import them explicitly. 
// These objects provides the functionalities such as working with files, streams and process the information.

// In Browser the global object is window but in Node.Js it is global.

// Global objects

// 1. global
// In Node.js, global is like the main container where you can store or access things 
// that you want to use anywhere in your code — in same file or in any function in same file — without needing to import them.
// In this file global is diff and in other file global is diff as we cannot access the variables defined here in other.

// console.log(global);
global.x = "Welcome to Node.js Tutorial...";
// console.log(global);
// console.log(global.x);

global.name = "Kartik Singh Bisht";
// console.log(global);
function hello(){
    console.log("Hello ",name);
}
// hello();

// 2. console
// The console object is used to print the messages to the console and debug applications. 
// It provides the various methods to log messages with different levels of importance, 
// making it the crucial tool for the users.

/*

console.log() − It outputs a standard message.
console.warn() − It displays a warning message.
console.error() − It shows an error message.
console.debug() − It is used for debugging purposes.

*/

// 3. process
// The process object in the Node.js is used to provide the detailed information and control 
// over the running Node.js process. It allows the users to interact with the system environment, 
// retrieve the process-related information and manage the execution behaviour.
// Here the running node.js process means the Node.js program that is currently executing.
//                               OR
// It gives you information and control about the Node.js program that is currently running.

// console.log(process);
console.log("Process ID:", process.pid);
console.log("Node.js Version:", process.version);
console.log("Command-line arguments:", process.argv);
console.log("Process Uptime:", process.uptime(), "seconds");
console.log("Current Working Directory:", process.cwd());
console.log("Memory Usage:", process.memoryUsage());

// 4. __dirname and __filename
// __dirname - It represents the absolute directory path of the script being executed.
// It is used for constructing the file paths and handling the directories.

// __filename
// It represents the absolute file path of the script being executed.
// It helps in logging, debugging and file management.

console.log("Directory Name:", __dirname);
console.log("File Name:", __filename);

// 5. Timers
// The Timers in the Node.js provides a way to execute the code after a delay or at the fixed interval. 
// These are the part of the global objects and do not require importing any module.

// setTimeout()
// It executes the function once after a specified delay and returns the Timeout object, 
// which can be cleared by using the clearTimeout().

let x = setTimeout(() => {
    console.log("Executed after 5 seconds");
}, 5000);
clearTimeout(x);

// setInterval
// It executes the function repeatedly at a fixed interval and returns the interval object , 
// which can be cleared using the clearInterval().

let z = setInterval(() => {
    console.log("Runs every 3 seconds");
}, 5);
clearInterval(z);

// 6. Buffer
// The Buffer class is used to for handling the binary data in the Node.js. 
// It allows direct manipulation of the memory, making it useful for working with streams, file systems and networking.
let w = Buffer.alloc(2);
w.write("TP, TutorialsPoint");
// console.log(w);//gives the buffer of data
console.log(w.toString());


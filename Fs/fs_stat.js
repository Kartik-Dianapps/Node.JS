const fs = require("fs");
/*

Every file comes with a set of details that we can inspect using Node.js.
fs module provides a method called stat() which gives the details of a file.
You can call it by passing a file path, and once Node.js gets the file details 
it will call the callback function you pass, with 2 parameters: an error message, and the file stats:

*/

// This is the async version of stat which means it will not block the main thread
// fs.stat("./fsAsyncAwait.js", (err, stats) => {
//     if (err) {
//         throw err;
//     }
//     console.log(stats);
// })
// console.log("Hi")

// Node.js also provides a sync method, which blocks the thread until the file stats are ready:
// try {
//   const stats = fs.statSync('./fsAsyncAwait.js');
//   console.log(stats);
// } catch (err) {
//   console.error(err);
// }
// console.log("Hi")


// Now here the stats variable contains a lot of information regarding the file
// fs.stat("./fsAsyncAwait.js", (err, stats) => {
//     if (err) {
//         throw err;
//     }
//     console.log(stats);
//     // to check it is a file or not
//     console.log(stats.isFile());
//     // to check it is a directory or not
//     console.log(stats.isDirectory());

//     console.log(stats.isSymbolicLink());   
//     // to get the file size in bytes 
//     console.log(stats.size);    
// })

/*

A symbolic link is like a shortcut.
Imagine you have a file called real.txt.
You create a shortcut called link.txt that points to real.txt.
So when you open or read link.txt, the system automatically redirects you to real.txt.

*/


// Another syntax of this is by using promises

// fs.promises.stat("./fsAsyncAwait.js")
// .then( (stats) => {
// console.log(stats);
// // to check it is a file or not
// console.log(stats.isFile());
// // to check it is a directory or not
// console.log(stats.isDirectory());

// console.log(stats.isSymbolicLink());   
// // to get the file size in bytes 
// console.log(stats.size);    
// }).catch((err)=>{
//     console.log(err);
// })


// using async await 
const fileStats = async () => {
    try {
        const stats = await fs.promises.stat("fsAsyncAwait.js");
        console.log(stats);
        // to check it is a file or not
        console.log(stats.isFile());
        // to check it is a directory or not
        console.log(stats.isDirectory());

        console.log(stats.isSymbolicLink());
        // to get the file size in bytes 
        console.log(stats.size);
    } catch (error) {
        console.error(error)
    }
}
fileStats();
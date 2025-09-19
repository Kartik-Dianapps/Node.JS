// An executable file is a file that your computer can run directly as a program.

// exec()
// Runs a full command like in your terminal, including pipes (|), redirection, and all shell features.
// It collects the entire output in memory and gives it to you after the command finishes.

// const { exec } = require('child_process');

// exec('node --version', (error, stdout, stderr) => {
//   if (error) {
//     console.error(error);
//     return;
//   }
//   console.log(`Node version is: ${stdout}`);
// });

// execFile()
// The execFile() method runs an executable file directly 
// without spawning a shell, making it more efficient than exec() for running binaries and scripts directly.
const { execFile } = require('child_process');

execFile('node', ['--version'], (error, stdout, stderr) => {
  if (error) {
    console.error(error);
    return;
  }
  console.log(`Node version is: ${stdout}`);
});

// You’re telling Node.js:
// Run the Node executable binary and give it --version as an argument.


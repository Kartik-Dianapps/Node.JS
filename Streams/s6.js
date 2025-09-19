// The stream.pipeline() Method
// The pipeline() function (available since Node.js v10.0.0) is a more robust way to pipe streams together, especially for error handling.

const { pipeline } = require('stream');
const fs = require('fs');
const zlib = require('zlib');

// Create a pipeline that handles errors properly
// pipeline(
//   fs.createReadStream('input.txt'),
//   zlib.createGzip(),
//   fs.createWriteStream('destination.txt.gz'),
//   (err) => {
//     if (err) {
//       console.error('Pipeline failed:', err);
//     } else {
//       console.log('Pipeline succeeded!');
//     }
//   }
// );

// Object Mode Streams
// Streams can work with JavaScript objects instead of just strings and buffers:

const { Readable } = require('stream');

// Create a readable stream in object mode
const objectStream = new Readable({
  objectMode: true,
  read() {}
});
// Push objects to the stream
objectStream.push({ id: 1, name: 'Alice' });
objectStream.push({ id: 2, name: 'Bob' });
objectStream.push(null); // Signal end of stream
// Consume the stream
objectStream.on('data', (obj) => {
  console.log('Received:', obj);
});
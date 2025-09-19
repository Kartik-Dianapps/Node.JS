// Handling Backpressure

// What is BackPressure in Node.js?

// In Node.js writable streams:
// You’re writing data into the stream.
// If you write faster than the stream can handle, Node says:
// “Whoa! Slow down a bit — I'm not done writing yet.”
// That’s called backpressure.

// The write() method returns a boolean indicating if it's safe to continue writing.
const fs = require('fs');
const zlib = require('zlib');

const writableStream = fs.createWriteStream('output.txt');

function writeData() {
  let i = 100;
  function write() {
    let ok = true;
    do {
      i--;
      if (i === 0) {
        // Last time, close the stream
        writableStream.write('Last chunk!\n');
        writableStream.end();
      } else {
        // Continue writing data
        const data = `Data chunk ${i}\n`;
        // Write and check if we should continue
        ok = writableStream.write(data);
      }
    }
    while (i > 0 && ok);

    if (i > 0) {
      // We need to wait for the drain event before writing more
      writableStream.once('drain', ()=>{
        write();
      });
    }
  }
  write();
}

writeData();
writableStream.on('finish', () => {
  console.log('All data written successfully.');
});

/*
 so that means stream will write data till the stream can handle that data 
 if at some point stream gets more data which it cannot handle so 
 it will stop accepting new data till it will not write all the previous data and 
 when it is able to handle new  data then drain event will be triggered then 
 it will resume writing to file right or not
 */

// Pipe
// The pipe() method connects a readable stream to a writable stream, 
// automatically managing the flow of data and handling backpressure.

// Create readable and writable streams
// const readableStream = fs.createReadStream('s1.js');
// const writableStream1 = fs.createWriteStream('destination.txt');

// // Pipe the readable stream to the writable stream
// readableStream.pipe(writableStream1);

// // Handle completion and errors
// readableStream.on('error', (err) => {
//   console.error('Read error:', err);
// });

// writableStream1.on('error', (err) => {
//   console.error('Write error:', err);
// });

// writableStream1.on('finish', () => {
//   console.log('File copy completed!');
// });

// pipe chaining
// You can chain multiple streams together using pipe().
// This is especially useful when working with transform streams.

// Create a pipeline to read a file, compress it, and write to a new file
fs.createReadStream('destination.txt')
  .pipe(zlib.createGzip()) // Compress the data
  .pipe(fs.createWriteStream('destination.txt.gz'))
  .on('finish', () => {
    console.log('File compressed successfully!');
  });



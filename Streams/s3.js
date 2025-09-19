// Readable Streams
// A Readable Stream lets you get data from source, bit by bit, instead of all at once.

/*

Where Do We Use Readable Streams?

Here are some common examples:

📁 fs.createReadStream()	Reading a file piece by piece instead of all at once
🌐 HTTP responses (client)	Getting a website's response bit by bit, like loading a video
🌐 HTTP requests (server)	Reading data sent by a user in chunks, like a form upload

*/
const fs = require('fs');

// Create a readable stream from a file
// const readableStream = fs.createReadStream('s1.js', {
//   encoding: 'utf8',
//   highWaterMark: 64 * 1024 // 64KB chunks
// });

// Flowing mode

// Events for readable streams
// readableStream.on('data', (chunk) => {
//   console.log(`Received ${chunk.length} bytes of data.`);
//   console.log(chunk);
// });

// readableStream.on('end', () => {
//   console.log('No more data to read.');
// });

// readableStream.on('error', (err) => {
//   console.error('Error reading from stream:', err);
// });

// Reading modes 

// Readable streams operate in one of two modes:
// Flowing Mode: Data is read from the source and provided to your application as quickly as possible using events
// Paused Mode: You must explicitly call stream.read() to get chunks of data from the stream

// Paused mode example
const readableStream1 = fs.createReadStream('input.txt', {
  encoding: 'utf8',
  highWaterMark: 64 * 1024 // 64KB chunks
});

// Manually consume the stream using read()
readableStream1.on('readable', () => {
  let chunk;
  while (null !== (chunk = readableStream1.read())) {
    console.log(`Read ${chunk.length} bytes of data.`);
    console.log(chunk);
  } });

readableStream1.on('end', () => {
  console.log('No more data to read.');
});


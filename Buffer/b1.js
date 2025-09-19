// Buffer in Node.js
// The Buffer module in Node.js is used to handle binary data.
// Buffers are similar to arrays of integers but are fixed-length and 
// correspond to raw memory allocations outside the V8 JavaScript engine.
// Node.js provides the Buffer class as a global object, so you don't need to require or import it explicitly.


// How to create a buffer from a string
const buff = Buffer.from("Hello, World!!!");
// console.log(buff);

// to convert buffer to string
// console.log("Buffer to String:",buff.toString());

// to access a individual byte
// console.log(buff[0]);// gets the ascii value

// To get buffer length and it is in bytes
// console.log("Buffer Length in Bytes:",buff.length);


// Other ways to create a buffer
// 1. Buffer.alloc()
// Creates a new Buffer of the specified size, initialized with zeros.
// This is the safest way to create a new buffer as it ensures no old data is present.

// Create a buffer of 10 bytes filled with zeros
const buffer1 = Buffer.alloc(10);
// console.log(buffer1);

// 2. Buffer.allocUnsafe()
// Creates a new Buffer of the specified size, but doesn't initialize the memory.
// This is faster than Buffer.alloc() but may contain old or sensitive data.
// Always fill the buffer before use if security is a concern.

// Create an uninitialized buffer of 10 bytes
const buffer2 = Buffer.allocUnsafe(10);
// console.log(buffer2);

// Fill the buffer with zeros for security
buffer2.fill(0);
// console.log(buffer2);

// 3. Buffer.from()
// Creates a new Buffer from various sources like strings, arrays, or ArrayBuffer. 
// This is the most flexible way to create buffers from existing data.

// Create a buffer from a string
const buffer3 = Buffer.from('Hello, World!');
console.log(buffer3);

console.log(buffer3.toString());

// Create a buffer from an array of integers
const buffer4 = Buffer.from([65, 66, 67, 68, 69]);
console.log(buffer4);

console.log(buffer4.toString());

// Create a buffer from another buffer
const buffer5 = Buffer.from(buffer4);
console.log(buffer5);

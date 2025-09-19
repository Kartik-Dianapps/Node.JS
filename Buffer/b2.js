// Using Buffers

// Writing to buffer
// You can write data to a buffer using various methods:

// Create an empty buffer
const buffer = Buffer.alloc(10);

// Write a string to the buffer
// buffer.write('Hello');
// console.log(buffer);

// console.log(buffer.toString());

// // Write bytes at specific positions
// buffer[5] = 44; // ASCII for ','
// buffer[6] = 32; // ASCII for space
// buffer.write('Node', 7);// writes only Nod as buffer becomes full
// console.log(buffer.toString());


// Reading from a buffer
// Create a buffer from a string
const buffer1 = Buffer.from('Hello, Node.js!');

// console.log(buffer1);

// Read the entire buffer as a string
// console.log(buffer1.toString());

// Read a portion of the buffer (start at position 7, end before position 11)
// console.log(buffer1.toString('utf8', 7, 11));

// Read a single byte
// console.log(buffer1[0]);

// Convert the ASCII code to a character
// console.log(String.fromCharCode(buffer1[0]));

// Iterating through loops 
// Buffers can be iterated like arrays:

// Create a buffer from a string
// const buffer2 = Buffer.from('Hello');

// // Iterate using for...of loop
// for (const byte of buffer2) {
// console.log(byte);// ascii value of each character
// }

// // Iterate using forEach
// buffer2.forEach((byte, index) => {
//   console.log(`Byte at position ${index}: ${byte}`);
// });


// Buffer Methods

// Buffer.compare()
// It’s a method used to compare two buffers, like comparing two strings or arrays.

//-1 (or < 0)	buffer1 comes before buffer2
// 0	        buffer1 is equal to buffer2
// 1 (or > 0)	buffer1 comes after buffer2

// It compares each byte (just like comparing strings alphabetically).

const buffer4 = Buffer.from('ABC');
const buffer5 = Buffer.from('BCD');
const buffer6 = Buffer.from('ABC');

// console.log(Buffer.compare(buffer4, buffer5));//-1
// console.log(Buffer.compare(buffer5, buffer6));//1
// console.log(Buffer.compare(buffer4, buffer6));//0

// buffer.copy()
// Copies data from one buffer to another:

const source = Buffer.from('Hello, World!');
const target = Buffer.alloc(source.length);

// Copy from source to target
// source.copy(target);

// console.log(target.toString());

// // Create a target buffer for partial copy
// const partialTarget = Buffer.alloc(5);

// // Copy only part of the source (starting at index 7)
// source.copy(partialTarget, 0, 7);

// console.log(partialTarget.toString());

// buffer.slice()
// buffer.slice(start, end) creates a new buffer that points to a part of the original buffer.

const buffer7 = Buffer.from('Hello, World!');

// Create a slice from position 7 to the end
const slice1 = buffer7.slice(7);
// console.log(slice1.toString());

// Create a slice from position 0 to 5
const slice2 = buffer7.slice(0, 5);
// console.log(slice2.toString());

// Important: slices share memory with original buffer
slice1[0] = 119; // ASCII for 'w' (lowercase)
// console.log(slice1.toString());
// console.log(buffer7.toString());

// buffer.toString()
// Decodes a buffer to a string using a specified encoding:
const buffer8 = Buffer.from('Hello, World!');

// Default encoding is UTF-8
// console.log(buffer8.toString());

// // Specify encoding
// console.log(buffer8.toString('utf8'));

// // Decode only a portion of the buffer
// console.log(buffer8.toString('utf8', 0, 5));

// // Using different encodings
// const hexBuffer = Buffer.from('48656c6c6f', 'hex');
// console.log(hexBuffer.toString());

// const base64Buffer = Buffer.from('SGVsbG8=', 'base64');
// console.log(base64Buffer.toString());

// buffer.equals()
// Compares two buffers for content equality:
const buffer9 = Buffer.from('Hello');
const buffer10 = Buffer.from('Hello');
const buffer11 = Buffer.from('World');

console.log(buffer9.equals(buffer10));

console.log(buffer9.equals(buffer11));

console.log(buffer9 === buffer10);// checks the references
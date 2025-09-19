// Advanced Buffer methods

// 1. Concatenating buffers
// You can combine multiple buffers into one using Buffer.concat():

const buf1 = Buffer.from('Hello, ');
const buf2 = Buffer.from('Node.js!');

// Concatenate buffers
const combined = Buffer.concat([buf1, buf2]);
console.log(combined.toString()); // 'Hello, Node.js!'

// With a maximum length parameter
const partial = Buffer.concat([buf1, buf2], 5);
console.log(partial.toString()); // 'Hello'

// Searching in Buffers
// Buffers provide methods to search for values or sequences:

// Find the first occurrence of a value
console.log(combined.indexOf('Node')); // 7

// Check if buffer contains a value
console.log(combined.includes('awesome')); // true

// Find the last occurrence of a value
console.log(combined.lastIndexOf('e')); // 24


// Working with encoding 
// Create a string
const str = 'Hello, World!';

// Convert to different encodings
const utf8Buffer = Buffer.from(str,'utf8');
console.log('UTF-8:', utf8Buffer);

const base64Str = utf8Buffer.toString('base64');
console.log('Base64 string:', base64Str);

const hexStr = utf8Buffer.toString('hex');
console.log('Hex string:', hexStr);

// Convert back to original
const fromBase64 = Buffer.from(base64Str, 'base64').toString('utf8');
console.log('From Base64:', fromBase64);

const fromHex = Buffer.from(hexStr, 'hex').toString('utf8');
console.log('From Hex:', fromHex);

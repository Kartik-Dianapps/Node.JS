// Streams in Node.js
// What is a Stream?
// A stream is like a conveyor belt that brings you data little by little, instead of delivering it all at once.

// Imagine:
// You’re reading a big book.
// Instead of reading the whole book at once, you read it page by page.
// Each page = chunk of data.

// Real-world example:
// Let’s say you're downloading a video:
// Without streams: You wait for the whole video to download before watching.
// With streams: You start watching immediately, as it downloads bit by bit (like on YouTube).

/*

Why Streams Are Useful:
->Don’t load all data in memory (great for large files).
->Faster and efficient (start working with data as it comes).
->Useful for real-time data (like live chats or audio).


Types of Streams:
Readable → Data comes in (e.g., reading a file)
Writable → Data goes out (e.g., writing to a file)
Duplex → Both in and out (e.g., a network socket)
Transform → Modify data as it passes through (e.g., compressing or encrypting data)


Streams are one of Node.js's most powerful features and are used extensively in:

.File system operations (reading/writing files)
.HTTP requests and responses
.Data compression and decompression
.Database operations
.Real-time data processing

*/
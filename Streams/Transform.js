// Transform Stream
// It's a special type of duplex stream — because it can read input, transform it, and write output.

const { Transform } = require('stream');
const fs = require('fs');

// Create a transform stream that converts text to uppercase
class UppercaseTransform extends Transform {
  _transform(chunk, encoding, callback) {
    // Transform the chunk to uppercase
    const upperChunk = chunk.toString().toUpperCase();
    // Push the transformed data
    this.push(upperChunk);
    // Signal that we're done with this chunk
    callback();
  }
}

// Create an instance of our transform stream
const uppercaseTransform = new UppercaseTransform();

// Create a readable stream from a file
const readableStream = fs.createReadStream('input.txt');

// Create a writable stream to a file
const writableStream = fs.createWriteStream('output-uppercase.txt');

// Pipe the data through our transform stream
readableStream
  .pipe(uppercaseTransform)
  .pipe(writableStream)
  .on('finish', () => {
    console.log('Transformation completed!');
});

/*

Stream Events:

Readable Stream Events
data:                     Emitted when the stream has data available to read
end:                      Emitted when there's no more data to be consumed
error:                    Emitted if an error occurs while reading
close:                    The stream was closed completely.	                                            
readable:	                There's data ready, and you can now start reading it using .read() manually.	


Writable Stream Events:

drain:	The stream was full, but now it's ready for more data.	                 
finish:	You've finished writing all the data.	      
error:	Something went wrong while writing.	                 
close:	The stream was closed completely.	         
pipe:	  Another stream is now connected using .pipe() to this one.	      
unpipe:	A stream was disconnected using .unpipe().	                                      
*/




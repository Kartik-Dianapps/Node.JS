const fs = require('fs');

// Read file asynchronously with callback

// fs.readFile('myfile.txt', 'utf8', (err, data) => {
//   if (err) {
//     console.error('Error reading file:', err);
//     return;
//   }
//   console.log('File content:', data);
// });

// console.log("Hi");

// How to read an image

// fs.readFile('./mango.webp',(err,data)=>{
//     if(err){
//         console.log(err);
//         throw err;
//     }
//     console.log(data);
// })

// async function readFileExample() {
//   try {
//     const data = await fs.promises.readFile('./mango.webp');
//     console.log('File content:', data);
//   } catch (err) {
//     console.error('Error reading file:', err);
//   }
// }
// readFileExample();
// console.log("Hi");
// for(let i=0;i<6;i++){
//     console.log(i);
// }

// using promisify

// const { promisify } = require('util');
// const readFileAsync = promisify(require('fs').readFile);

// async function readWithPromisify() {
//   try {
//     const data = await readFileAsync('myfile.txt', 'utf8');
//     console.log(data);
//   } catch (err) {
//     console.error(err);
//   }
// }

// readWithPromisify();

// Note:Best Practice: Always specify the character encoding (like 'utf8') when reading text files to get a string instead of a Buffer.

// Writing files

async function writeFileExample() {
  try {
    // Write text to a file
    await fs.promises.writeFile('myfile.txt', 'Hello, World!', 'utf8');

    // Write JSON data
    const data = { name: 'John', age: 30, city: 'New York' };
    await fs.promises.writeFile('data.json', JSON.stringify(data, null, 2), 'utf8');

    console.log('Files created successfully');
  } catch (err) {
    console.error('Error writing files:', err);
  }
}

writeFileExample();
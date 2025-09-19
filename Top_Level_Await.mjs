// top-level-await-example.mjs
// It says that we can use await outside the async fns if and only if we make the file with .mjs file extension
// or setting the type = "module" in package.json file

const response = await fetch('https://dummyjson.com/c/3029-d29f-4014-9fb4');
const data = await response.json();
console.log(data);

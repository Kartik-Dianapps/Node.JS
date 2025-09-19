// Path Module
const path = require("path");

// The Path module is a built-in Node.js module that provides tools for handling 
// and transforming file paths across different operating systems.
//                        OR
// when you want to work with files and directory paths then node.js provides a in-built module
// which is called as path module and to use this you don't have to install any external package.
// windows uses backslash(\) and linux or macOS uses forwardslash(/)

// path.basename()
// returns the last portion of path or we can say returns the filename from the path if it is the last part in path.

// getting a filename with extension
// const filename = path.basename(filepath);
// console.log(filename);

// getting a file without the extension
// const fileWithoutExt = path.basename(filename,'.js');
// console.log(fileWithoutExt);

// what if only directories are there then
// console.log(path.basename(dirname));

// These variables are present only in Common Js module.
// __filename gives the absolute file path of currently executing file.
// const filepath = __filename
// console.log("Full File Path:",filepath);

// __dirname gives the absolute directory path of currently executing file.
// const dirname = __dirname;
// console.log("Full directory path:",dirname);

// How to build paths 
// const configPath = path.join(dirname,'config','config-lock.json');
// console.log("Full Config file path:",configPath);

// console.log("Directory path using dirname():",path.dirname(configPath));


// How to use __filename and __dirname in ES modules

// ES Module (e.g., app.mjs or "type": "module" in package.json)
// import { fileURLToPath } from 'url';
// import { dirname } from 'path';

// Get the current module's URL
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// console.log('ES Module file path:', __filename);
// console.log('ES Module directory:', __dirname);

// path.extname()
// Returns the extension of a path, from the last occurrence of the . character to the end of the string.
// const extension = path.extname('file.txt');
// console.log(extension);

// console.log(path.extname('index.html'));
// console.log(path.extname('index.coffee.md'));
// console.log(path.extname('index.'));
// console.log(path.extname('index'));
// console.log(path.extname('.index'));//Starts with dot = hidden file, not extension

// path.join()
/*

What is path.join()?
It's a method from Node.js's path module.
It combines multiple path parts (segments) into one full path.

It automatically uses the correct separator depending on your OS:
On Windows: \
On Linux/macOS: /

It also cleans up (normalizes) the path by:
Removing unnecessary . (current folder)
Resolving .. (go up one folder)
Fixing extra slashes like //

*/
// Join path segments
const fullPath = path.join('/users', 'docs', 'file.txt');
// console.log(fullPath); // Output depends on OS

// Handle relative paths and navigation
// console.log(path.join('/users', '../system', './logs', 'file.txt'));

// Handle multiple slashes
// console.log(path.join('/users', '//docs', 'file.txt')); // Normalizes slashes

// path.resolve()
// It builds an absolute path (a complete path from the root).
// It processes from right to left — until it finds an absolute path (/ or C:\).
// If no absolute path is found, it starts from the current working directory.

// 1. Resolve relative to current working directory
// console.log(path.resolve('file.txt'));

// 2. Resolve with multiple segments
// console.log(path.resolve('/users', 'docs', 'file.txt'));

// 3. Right-to-left processing
// console.log(path.resolve('/first', '/second', 'third')); // '/second/third'

// 4. Using __dirname for module-relative paths
// console.log(path.resolve(__dirname, 'config', 'app.json'));

// path.parse()
// Returns an object whose properties represent significant elements of the path.

// Parse a file path
const pathInfo = path.parse('/users/docs/file.txt');
// console.log(pathInfo);
/* Output on Unix/macOS:
{
  root: '/',
  dir: '/users/docs',
  base: 'file.txt',
  ext: '.txt',
  name: 'file'
}
*/

// Accessing parsed components
// console.log('Directory:', pathInfo.dir); // /users/docs
// console.log('Filename:', pathInfo.base); // file.txt
// console.log('Name only:', pathInfo.name); // file
// console.log('Extension:', pathInfo.ext); // .txt

// Note: The output of path.parse() can be passed to path.format() to reconstruct the path.


// path.format()
// Returns a path string from an object, which is the opposite of path.parse().

// Method 1: Using dir and base
const pathString1 = path.format({
dir: '/users/docs',
base: 'file.txt'
});
// console.log(pathString1); // '/users/docs/file.txt'

// Method 2: Using root, dir, name, and ext
const pathString2 = path.format({
root: '/',
dir: '/users/docs',
name: 'file',
ext: '.txt'
});
// console.log(pathString2); // '/users/docs/file.txt'

// Practical example: Modify and reconstruct a path
const parsedPath = path.parse('/users/docs/old-file.txt');
parsedPath.base = 'new-file.md';
const newPath = path.format(parsedPath);
// console.log(newPath); // '/users/docs/new-file.md'

// Note: When using path.format(), if the dir and root properties are provided, root is ignored.

// path.normalize()
// It removes extra slashes, handles . and .., and gives a clean, proper path.

// Resolve relative navigation
// console.log(path.normalize('/users/./docs/../data/file.txt')); // '/users/data/file.txt'

// Handle multiple consecutive slashes
// console.log(path.normalize('/users//docs////file.txt')); // '/users/docs/file.txt'

// path.relative()
// It tells you how to get from one path to another, like giving directions.
// It returns a relative path from the first path (start point) to the second path (destination).
// If both paths are the same, it returns an empty string.

// case 1
// console.log(path.relative('/users/docs/file.txt', '/users/images/photo.jpg'));
// case 2
// console.log(path.relative('/users/docs/file1.txt', '/users/docs/file2.txt'));
// case 3
// console.log(path.relative('/users/docs/file.txt', '/users/docs/file.txt'));


// path.isAbsolute()
// It checks if a path is absolute or not.

// POSIX (Unix/Linux/macOS)
console.log(path.isAbsolute('/users/docs')); // true
console.log(path.isAbsolute('users/docs')); // false

// Windows
console.log(path.isAbsolute('C:\\temp')); // true
console.log(path.isAbsolute('temp')); // false

// UNC paths (Windows network paths)
console.log(path.isAbsolute('\\\\server\\share')); // true

// Practical example: Ensure absolute path for config files
function ensureAbsolute(configPath) {
  return path.isAbsolute(configPath)
    ? configPath
    : path.resolve(__dirname, configPath);
  }

console.log(ensureAbsolute('config.json')); // Resolves to absolute path
console.log(ensureAbsolute('/etc/app/config.json')); // Already absolute
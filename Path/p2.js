// path properties
const path = require("path");

// path.sep 
// It's the symbol used to separate folders in a file path.
// Depends on the platform:
// Windows: \\ (backslash)
// Linux/macOS: / (forward slash)

// console.log(path.sep);
const parts = ['users', 'docs', 'file.txt'];
const filePath = parts.join(path.sep); 
// console.log(filePath);

const pathToSplit = process.platform === 'win32'
  ? 'C:\\Users\\docs\\file.txt'
  : '/users/docs/file.txt';

const pathParts = pathToSplit.split(path.sep);
console.log(pathParts);

// path.delimiter
// Used to separate multiple paths in environment variables like PATH.

// Get the platform-specific delimiter
console.log(`Path delimiter: ${JSON.stringify(path.delimiter)}`); // ';' on Windows, ':' on POSIX

// Working with PATH environment variable
function findInPath(executable) {
  if (!process.env.PATH) return null;

  // Split PATH into directories
  const pathDirs = process.env.PATH.split(path.delimiter);

  // Check each directory for the executable
  for (const dir of pathDirs) {
    try {
      const fullPath = path.join(dir, executable);
      require('fs').accessSync(fullPath, require('fs').constants.X_OK);
      return fullPath;
    } catch (err) {
      // File not found or not executable
      continue;
    }
  }
  return null;
}

// Example: Find node executable in PATH
// const nodePath = findInPath(process.platform === 'win32' ? 'node.exe' : 'node');
// console.log('Node.js path:', nodePath || 'Not found in PATH');

// path.win32
// Provides access to Windows-specific path methods, allowing you to work with Windows-style paths 
// regardless of the operating system you're running on.

// Always use Windows-style path handling
const winPath = 'C:\\Users\\user\\Documents\\file.txt';
console.log('Windows basename:', path.win32.basename(winPath));
console.log('Windows dirname:', path.win32.dirname(winPath));

// Normalize Windows paths
console.log('Normalized path:', path.win32.normalize('C:\\\\temp\\\\foo\\..\\bar\\file.txt'));

// Convert between forward and backward slashes
const mixedPath = 'C:/Users/User/Documents//file.txt';
console.log('Normalized mixed slashes:', path.win32.normalize(mixedPath));

// Working with UNC paths
const uncPath = '\\\\server\\share\\folder\\file.txt';
console.log('UNC path components:', path.win32.parse(uncPath));

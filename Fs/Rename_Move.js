// Renaming and Moving files
// The fs.rename() method can be used for both renaming and moving files.

// Basic file renaming
const fs = require("fs/promises");
const path = require("path");

async function renameFile() {
  const oldPath = './output.txt';
  const newPath = './OutputNew.txt';

  try {
    // Check if source file exists
    await fs.access(oldPath);

    // Check if destination file already exists
    try {
      await fs.access(newPath);
      console.log('Destination file already exists');
      return;
    } catch (err) {
      // Destination doesn't exist, safe to proceed
    }

    // Perform the rename
    await fs.rename(oldPath, newPath);
    console.log('File renamed successfully');
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.log('Source file does not exist');
    } else {
      console.error('Error renaming file:', err);
    }
  }
}

// Usage
// renameFile();


// Moving files between directories
// fs.rename() method can be used to move files between directories
async function moveFile() {
  const sourceFile = './source/2.js';
  const targetDir = './dest';
  const targetFile = path.join(targetDir, '1.js');

  try {
    // Ensure source file exists
    await fs.access(sourceFile);

    // Create target directory if it doesn't exist
    await fs.mkdir(targetDir, { recursive: true });

    // Move the file
    await fs.rename(sourceFile, targetFile);

    console.log('File moved successfully');
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.log('Source file does not exist');
    } else if (err.code === 'EXDEV') {
      console.log('Cross-device move detected, using copy+delete fallback');
      await moveAcrossDevices(sourceFile, targetFile);
    } else {
      console.error('Error moving file:', err);
    }
  }
}

// why target file in rename instead of targetDir ?
// Because fs.rename(oldPath, newPath) needs the full path of the new file, not just the directory.

async function moveAcrossDevices(source, target) {
  try {
    // Copy the file
    await fs.copyFile(source, target);

    // Delete the original
    await fs.unlink(source);

    console.log('File moved across devices successfully');
  } catch (err) {
    // Clean up if something went wrong
    try { await fs.unlink(target); } catch (e) {}
    throw err;
  }
}

// Usage
// moveFile();


// How to rename multiple files using regex

async function batchRename() {
  const directory = './images';
  const pattern = /^image(\d+)\.jpg$/;

  try {
    // Read directory contents
    const files = await fs.readdir(directory);

    // Process each file
    for (const file of files) {
      const match = file.match(pattern);
      console.log(match);
      
      if (match) {

        // match contains an array if matches the name of file otherwise null
        const [_, number] = match;

        // padding zeroes in start of no. if it is not three digit no. otherwise it does not
        const newName = `photo-${number.padStart(3, '0')}.jpg`;

        const oldPath = path.join(directory, file);
        const newPath = path.join(directory, newName);

        await fs.rename(oldPath, newPath);
        console.log(`Renamed: ${file} - ${newName}`);
      }
    }

    console.log('Batch rename completed');
  } catch (err) {
    console.error('Error during batch rename:', err);
  }
}

batchRename();

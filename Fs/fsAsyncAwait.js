const fs = require("fs");
const path = require("path");

const filename = "test.txt";

const filePath = path.join(__dirname,filename);

console.log(filePath);
console.log(__dirname);


// How to check how many files are there in a folder

const readFolder = async ()=>{
    try {
        const response = await fs.promises.readdir(__dirname);
        console.log(response);
    } catch (error) {
        console.error(error);
    }
}
// readFolder();

// CRUD

// Write(Create)

const createFile = async ()=>{
    try {
        await fs.promises.writeFile(filePath,"This is the Initial Content","utf8");
        console.log("File successfully created and content is written to it....");
    } catch (error) {
        console.error(error);
    }
}
// createFile();

// Read
const readFileEx = async ()=>{
    try {
        const response = await fs.promises.readFile(filePath,"utf8")
        console.log(response);
        console.log("File reading successfully completed....");
    } catch (error) {
        console.error(error);
    }
}
// readFileEx();

// Update 
const updateFileEx = async ()=>{
    try {
        await fs.promises.appendFile(filePath,"\nThis data is recently added by John...","utf8")
        console.log("New content is added successfully....");
    } catch (error) {
        console.error(error);
    }
}
// updateFileEx();

// Delete 

const deleteFileEx = async ()=>{
    try {
        await fs.promises.unlink(filePath)
        console.log("File deleted successfully....");
    } catch (error) {
        console.error(error);
    }
}
deleteFileEx();
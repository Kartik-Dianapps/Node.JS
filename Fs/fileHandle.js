// if we want more control over the file operations we can use file handles

// How to write in a file using file handles
const fs = require("fs/promises");

async function writeWithFileHandle() {
    let filehandle;

    try {
        // Open a file for writing (creates if doesn't exist)
        // But only if you open it in a mode that allows creation.
        filehandle = await fs.open("output.txt", "w");

        // Write content to the file
        await filehandle.write("First Line\n");
        await filehandle.write("Second Line\n");
        await filehandle.write("Third Line\n");
        await filehandle.write("Fourth Line\n");
        await filehandle.write("Fifth Line\n");

        console.log("Content is written successfully...");

    } catch (error) {
        console.error(error.message);
    }
    finally {
        // always close the file handle
        if (filehandle) {
            await filehandle.close();
        }
    }
}
// writeWithFileHandle();
// console.log("Hi");
// console.log("Hi");


// If any error occurred during the execution of async fn then also whole sync code is executed first..

// How to read a file using file handle

async function readWithFileHandle()
{
    let filehandle;

    try {
        filehandle = await fs.open("output.txt","r");
        const data = await filehandle.readFile({ encoding: "utf8" });

        console.log("File Content:\n",data);
        
    } catch (error) {
        console.error("Error:",error.message);
    }
    finally{
        if(filehandle)
        {
            await filehandle.close();
        }
    }
}

readWithFileHandle();
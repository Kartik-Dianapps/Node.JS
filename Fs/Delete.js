// Deleting a single file
const fs = require("fs").promises;

async function deleteFile() {
    // First we have to check that the file exists or not if it is then delete
    const file_path = "myfile.txt";
    
    try {
        // To check whether file exists or not use access method
        await fs.access(file_path);

        // If it is then delete the file
        await fs.unlink(file_path);
        console.log('File deleted successfully');
    } catch (err) {
        if (err.code === 'ENOENT') {
            console.log('File does not exist');
        }else {
            console.error('Error deleting file:', err);
        }
    }
}

// deleteFile();

async function deleteFiles() {
    
    const files = ["t1.txt","t2.txt","t3.txt"];
    
    try {
        await Promise.all(files.map((file)=>{
            fs.unlink(file)
            .then(()=>{
                return Promise.resolve();
            })
            .catch((err)=>{
                if(err.code !== "ENOENT")
                {
                    console.log("Error While deleting...");
                }
            })
        }))
        console.log('Files deleted successfully');
    } catch (error) {
        console.error('Error during file deletion:', err);
    }
}
deleteFiles();
// User and Environment
const os = require("os");
const path = require("path");

// os.userInfo()
// Returns information about the user who is currently running the Node.js program.

const user = os.userInfo();
// console.log(user);
console.log('User Information:');
console.log(`- Username: ${user.username}`);
console.log(`- User ID: ${user.uid}`);
console.log(`- Group ID: ${user.gid}`);
console.log(`- Home Directory: ${user.homedir}`);

// os.homedir()
// returns the home directory of current user
const homeDir = os.homedir();
console.log(`Home Directory: ${homeDir}`);

// we can create a path 
const configPath = path.join(homeDir,'.app','config.js');
// console.log(configPath);// /home/user/.app/config.js

// os.hostname()
// Returns the name of the computer (device) that the operating system is running on.
const hostname = os.hostname();
console.log(hostname);

// os.tmpdir()
// Returns the operating system's default directory for temporary files.
console.log(`Temporary Directory: ${os.tmpdir()}`);

// fork()
const { fork } = require('child_process');

const child = fork('./Cluster/child.js');

child.on('message', (message) => {
  console.log(`Message from child: ${message}`);
});

child.send('Hello from parent');
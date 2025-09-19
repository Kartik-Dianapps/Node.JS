// Http module
const http = require("http");

// How to create a http server
const server = http.createServer((req,res)=>{
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  res.end("hello world!!!")
})

const port = 3000;
server.listen(port,'localhost',()=>{
  console.log(`Server running at http://localhost:${port}/`);    
})


/*

Understanding the Code

http.createServer() - Creates a new HTTP server instance
The callback function is executed for each request with two parameters:
req - The request object (http.IncomingMessage)
res - The response object (http.ServerResponse)
res.writeHead() - Sets the response status code and headers
res.end() - Sends the response and ends the connection
server.listen() - Starts the server on the specified port

*/
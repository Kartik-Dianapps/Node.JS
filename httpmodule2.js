// How to access a request url

const http = require('http');
const url = require("url");

// const server = http.createServer((req, res) => {
//   // Get the URL and HTTP method
//   const { url, method } = req;

//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   console.log(req.url);
//   res.end(`You made a ${method} request to ${url}`);
// });

// server.listen(3000, () => {
//   console.log('Server running at http://localhost:3000/');
// });


// Parsing URLs with url module
// The url module provides utilities for URL resolution and parsing.
// It can parse a URL string into a URL object with properties for each part of the URL.

const server = http.createServer((req, res) => {
  // Parse the URL
  const parsedUrl = url.parse(req.url, true);
  console.log(parsedUrl);
  
  // Get different parts of the URL
  const pathname = parsedUrl.pathname; // The path without query string
  const query = parsedUrl.query; // The query string as an object

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    pathname,
    query,
    fullUrl: req.url
  }, null, 2));
});

server.listen(3000);


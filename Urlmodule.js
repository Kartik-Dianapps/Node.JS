// url module
// this i legacy api way
const url = require("url");
//        or
// this is WHATWG URL api way
// const { URL } = require('url');


// What is url module?
// The url module in Node.js helps you work with web addresses (URLs) easily.

// What can url module can do ?
// Split a URL into parts (parse):You can break a full web address into its individual components.
// Build a URL from parts:You can construct a complete URL by combining different values like protocol, host, path, etc.
// Modify parts of a URL:Want to change the query string or path? This module makes it easy.

// Parse an address with the url.parse() method, and 
// it will return a URL object with each part of the address as properties:

let addr = 'http://localhost:8080/default.htm?year=2017&month=february';
let q = url.parse(addr,true);
console.log(q);

console.log(q.host);
console.log(q.query);
console.log(q.pathname);

let queryObj = q.query;
console.log(queryObj.year);
console.log(queryObj.month);

/*

When you parse a URL, you get a URL object with the following properties:

href: The full URL that was parsed
protocol: The protocol scheme (e.g., 'http:')
host: The full host portion (e.g., 'example.com:8080')
hostname: The hostname portion (e.g., 'example.com')
port: The port number if specified
pathname: The path section of the URL
search: The query string including the leading ?
query: Either the query string without the ?, or a parsed query object
hash: The fragment identifier including the #

*/
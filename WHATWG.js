// WHATWG URL Api

const {URL} = require("url");

const addr = "https://example.org:8080/p/a/t/h?query=string&name=hello#hash";

const q = new URL(addr);
console.log(q);
// console.log(q.host);
// console.log(q.pathname);

console.log(q.searchParams.get('query'));
console.log(q.searchParams.get('name'));


// Legacy Api

const parsedUrl = require('url').parse(addr,true);

console.log(parsedUrl);
console.log(parsedUrl.query);
console.log(parsedUrl.query.name);
console.log(parsedUrl.query.query);





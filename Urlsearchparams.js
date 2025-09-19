// URLSearchParams Api
// The URLSearchParams API provides utility methods to work with the query string of a URL:

const {URL,URLSearchParams} = require("url");

const addr = new URL('https://example.com/?name=Kai&age=30');
console.log(addr);

const params = new URLSearchParams(addr.search);
//               Or
// const params = new URLSearchParams(addr.searchParams);
console.log(params);

console.log(params.get("age"));

params.append("sirname","Sharma");
console.log(params);

params.delete("sirname");
console.log(params);

console.log(params.toString());



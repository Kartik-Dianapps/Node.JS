import {add,subtract} from "./ESmodule.js"
import {sayHello,sayGoodbye} from "./ESmodule.js"

// sayHello();
// sayGoodbye();

// console.log(add(1,2));
// console.log(subtract(2,3));

// To enable ES module in node.js, there are several ways to enable ES modules:\

// 1. Using the .mjs File Extension
// The simplest way is to use the .mjs extension for your files.
// Node.js will automatically treat these files as ES Modules.

// 2. Setting "type": "module" in package.json
// To use ES Modules with regular .js files, add the following to your package.json:
// {
//   "name": "my-package",
//   "version": "1.0.0",
//   "type": "module"
// }
// With this setting, all .js files in your project will be treated as ES Modules.


// how to rename imports :
// import {add as sum,subtract as sub} from "./ESmodule.js"
// console.log(sum(1,2));
// console.log(sub(2,3));

// how to import everything 
// import * as math from "./ESmodule.js"

// to import default things
// import anything from "./DefaultExport.js";
// anything();

// how to import default export and normal export 
import anything,{VERSION} from "./DefaultExport.js"
console.log(VERSION);
anything();
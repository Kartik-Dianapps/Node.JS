// ES modules 

// Method 1 of exporting
export function sayHello() {
  console.log('Hello');
}

export function sayGoodbye() {
  console.log('Goodbye');
}

// Method 2
function add(a,b)
{
    return a + b;
}

function subtract(a,b)
{
    return a-b;
}

export {add,subtract}
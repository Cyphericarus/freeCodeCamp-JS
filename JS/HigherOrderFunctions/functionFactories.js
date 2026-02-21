const multiply = num => {
    return function(x) {
        return num * x;
    }
}

let double = multiply(2);
let triple = multiply(3);

console.log(double(5));
console.log(triple(5));
console.log();

// ----------------------------------------


function addN(n) {
    return function sum(x) {
        return n+x;
    }
}
let add = addN(10);
console.log(add(30));
console.log();


// ------------------------------------------

function makeGreeter(greeting) {
    return function(name) {
        return `${greeting}, ${name}!`;
    }
}

let hello = makeGreeter('Hello');
let helloMike = hello('Mike');

let adios = makeGreeter('Adios');
let adiosSandra = adios('Sandra');

console.log(helloMike);
console.log(adiosSandra);

// -------------------------------------------

function repeatStr (str) {
    return function (count) {
        return str.repeat(count);
    }
}

let stringToRepeat = repeatStr('Hello');
let repeat = stringToRepeat(5);

console.log(repeat);

// ----------------------------------------------

function prefixer (str) {
    return function (prefix) {
        return prefix+str;
    }
}

console.log(prefixer('kind')('Man'));




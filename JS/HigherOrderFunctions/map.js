let arr = [2, 5, 1, 7, 9];

let newArr = arr.map(ele => ele*2);

console.log(arr);
console.log(newArr);

console.log();
console.log();

//  -----------------------------------------

let array = [ 25, 33, 61, 78, 31];

let processed = array.map( (ele, ind, ar) => {
    console.log(`Ele: ${ele}`);
    console.log(`Ind: ${ind}`);
    console.log(`Array: ${ar}`);
    return ele**2;
});

console.log(processed);

// ---------------------------------------------


// -------------------------------- sum of array

function range(start, end) {
    return Array.from({ length: end - start + 1 }, (_, currVal) => start + currVal);
}

const nums = range(5, 10);

const sumNums = nums.reduce((accumulator, currVal, index, arr) => {
    return accumulator + currVal
}, 0);

// const sumNums = nums.reduce ( (accumulator, currVal, index, arr) => accumulator + currVal, 0);

console.log(`Sum is: ${sumNums}`);

// -------------------------------- product of array

const prodNums = nums.reduce((acc, currVal) => acc * currVal, 1);

console.log(prodNums);

// -------------------------------- finding max

const randN = [23, 55, 21, 92, 532, 84, 201];

const maxN = randN.reduce((max, curVal) => {
    // if(accum < curVal)
    //     accum = curVal;
    // return accum;

    // or

    return max < curVal ? curVal : max;
}
);

console.log(maxN);

// --------------------------------- counting object props

const names = ['Alice', 'Bob', 'Alice', 'Charlie', 'Bob'];

const count = names.reduce((accum, curVal) => {
    if (accum.hasOwnProperty(curVal))
        accum[curVal] += 1;
    else
        accum[curVal] = 1;
    return accum;
},
    {});

console.log(count);

// ---------------------------------  flattening a nested array

const nestArr = [[1, 2], [3, 4], [5]];

const flat = nestArr.reduce((acc, curr) => acc.concat(curr), []);

console.log(flat);
console.log();

// ----------------------------------- grouping by property

const bios = [{ name: 'Alice', age: 25 }, { name: 'Bob', age: 30 }, { name: 'Charlie', age: 25 }];

const grouped = bios.reduce((acc, cur) => {
    if (acc.hasOwnProperty(cur.age))
        acc[cur.age][acc[cur.age].length] = cur;
    else {
        acc[cur.age] = new Array();
        acc[cur.age][0] = cur;
    }
    return acc;
},
    {}
);

console.log(grouped);

// ------------------------------------- frequncy table

const numbers = [1, 2, 1, 3, 2, 1];

const freq = numbers.reduce((acc, cur) => {
    if (cur in acc)
        acc[cur] += 1;
    else
        acc[cur] = 1;
    return acc;
},
    {}
);

console.log(freq);

// --------------------------------------- removing duplicates

const withDups = [1, 2, 2, 3, 4, 4, 5];

const noDups = withDups.reduce( (acc, cur) => {
    if (!acc.includes(cur))
        acc.push(cur);
    return acc;
},
    new Array()
);

console.log(noDups);

// ----------------------------------------- concatenate strings

const strs = ['apple', 'banana', 'cherry'];

const str = strs.reduce ( (acc, cur, ind, arr) =>  (ind === arr.length - 1 
    ? acc + cur : acc + cur + ", "), '');

console.log(str);

// ----------------------------------------- average of nums

const numx = [2, 4, 6, 8];

const avg = numx.reduce ( (acc, cur, ind, arr) => (ind === arr.length - 1) ? (acc+cur)/arr.length : acc+cur , 0);

console.log(avg);

















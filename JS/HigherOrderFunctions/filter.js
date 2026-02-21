// Individuals more than 30 years old

const developers = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 },
    { name: "David", age: 25 }
];

let aboveThirty = developers.filter((ele) => {
    return ele['age']>30; 
})

console.log(aboveThirty);



// even nums

const range = (start, end) => {
    let arr = Array.from({length: end - start + 1}, (_, i) => start+i);
    return arr;
}

const nums = range(5, 20);

let odd = nums.filter(ele => ele%2!==0);

console.log(odd);





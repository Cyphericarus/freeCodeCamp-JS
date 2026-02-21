const arr = [1, 2, 3, 4, 5];
for (const num of arr) {
    console.log(num);
}

console.log();

const str = "freeCodeCamp";
for (const char of str) {
    console.log(char);
}

console.log()

for (let num of arr) {
    console.log(num + 1);
}

const people = [
    { name: 'John', age: 30 },
    { name: 'Jane', age: 25 },
    { name: 'Jim', age: 40 }
];

for(let obj of people) {
    console.log(obj.name);
}

console.log();

for (let obj in people) {
    console.log(obj);
}
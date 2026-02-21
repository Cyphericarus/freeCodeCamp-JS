let fruits = ["Banana", "Orange", "Apple", "Mango"];
const sorted = fruits.sort();
console.log(sorted);

const revSort = fruits.sort((a, b) => b.localeCompare(a));
console.log(revSort);

// --------------------------------------------------------

const numbers = [414, 200, 5, 10, 3];
numbers.sort((a, b) => a-b);
console.log(numbers); 
console.log(numbers.sort((a, b) => (b-a)));


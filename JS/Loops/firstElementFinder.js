function findElement(arr, func) {
    for (let ele of arr) {
        if (func(ele)) {
            return ele;
        }
    }
    return undefined;
}

console.log(findElement([1, 3, 5, 8, 9, 10], function(num) { return num % 2 === 0; }));
console.log(findElement(["hello", "world", "javascript"], function(str) { return str.length > 5; }));
function uniteUnique(...arrays) {
    let resultArray = [];

    for (let array of arrays) {
        for (let ele of array) {
            if (!resultArray.includes(ele))
                resultArray.push(ele);
        }
    }
    return resultArray;
}

console.log(uniteUnique([1, 3, 2], [5, 2, 1, 4], [2, 1]));
console.log(uniteUnique([1, 2, 3], [5, 2, 1, 4], [2, 1], [5, 6, 7, 8]));
console.log(uniteUnique([1, 3, 2, 3], [5, 2, 1, 4], [2, 1]));

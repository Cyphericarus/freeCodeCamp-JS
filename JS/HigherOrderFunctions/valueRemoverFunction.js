const destroyer = (arr, ...eles) => {
    const filtered = arr.filter(el => {
        return !eles.includes(el);
    })
    return filtered;
};

console.log(destroyer([1, 2, 3, 1, 2, 3], 2, 3));
console.log(destroyer([1, 2, 3, 5, 1, 2, 3], 2, 3));


const dropElements = (arr, func) => {
    let index;
    for (let i = 0; i <= arr.length - 1; i++) {
        if (func(arr[i])) {
            index = i;
            break;
        }
    }
    if (index !== undefined) {
        arr.splice(0, index);
    }
    else {
        arr.length = 0;
    }

    return arr;
}

console.log(dropElements([1, 1, 1, 2, 1, 1, 1], function (n) { return n === 2 }));
console.log(dropElements([1, 2, 3, 4], function (n) { return n >= 3; }));
console.log(dropElements([1, 2, 3, 4], function (n) { return n > 5; }));
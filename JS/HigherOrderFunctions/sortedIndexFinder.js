const nums = [20, 3, 5, 8, 32];

const getIndexToIns = (arr, num) => {
    return arr.sort((a, b) => a - b).findIndex(ele => ele >= num) === -1 ? arr.length : arr.sort((a, b) => a - b).findIndex(ele => ele >= num);
}

console.log(getIndexToIns(nums, 19));
console.log(getIndexToIns([10, 20, 30, 40, 50], 35));
console.log(getIndexToIns([3, 10, 5], 11));


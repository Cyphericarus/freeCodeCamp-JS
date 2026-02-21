function operationArray (arr, operation) {
    let result = [];

    for(let ele of arr) {
        result.push(operation(ele));
    }

    return result;
}

const double = x => x*2;

let nums = [32, 55, 22, 12, 66];
console.log(operationArray(nums, double));


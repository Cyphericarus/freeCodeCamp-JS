let num = 12;

const factorialCalculator = num => {
    let result = 1;

    while (num > 0) {
        result = result * num;
        num--;
    }
    return result;
}

let factorial = factorialCalculator(num);

let resultMsg = `Factorial of ${num} is ${factorial}`;

console.log(resultMsg);
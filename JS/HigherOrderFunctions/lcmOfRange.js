function gcd(a, b) {
    while (b)
        [a, b] = [b, a % b];
    return a;
}

function lcm(a, b) {
    return (Math.abs(a) / gcd(a, b)) * Math.abs(b);
}

function smallestCommons(arr) {
    const start = arr[0] > arr[1] ? arr[1] : arr[0];
    const end = arr[0] < arr[1] ? arr[1] : arr[0];

    let nums = Array.from({ length: end - start + 1 }, (_, curr) => start + curr);

    return nums.reduce( (acc, cur) => lcm(acc, cur));
}

console.log(smallestCommons([18, 23]));
console.log(smallestCommons([5, 1]));
console.log(smallestCommons([23, 18]));
console.log(smallestCommons([1, 5]));
console.log(smallestCommons([1, 13]));


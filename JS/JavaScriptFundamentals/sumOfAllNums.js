const sumAll = ([n, m]) => {
    let sum = 0;
    const smallest = n > m ? m : n;
    const largest = n > m ? n : m;

    for (let i = smallest; i <= largest; i++) {
        sum += i;
    }
    return sum;
}

console.log(sumAll([4, 1]));
console.log(sumAll([5, 11]));

// formula for sum of nums bw range(smallest, largest)
const largest = 4;
const smallest = 1;
console.log((largest*(largest+1))/2 - ((smallest-1) * smallest)/2);
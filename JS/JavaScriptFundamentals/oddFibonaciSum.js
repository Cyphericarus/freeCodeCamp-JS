const sumFibs = N => {
    let arr = [];
    let a = 0;
    let b = 1;
    let sum = 1;

    if (N === 0) {
        arr.push(0);
        return 0;
    }

    if (N === 1) {
        arr.push(1);
        return 1;
    }

    if (N > 1) {
        for (let i = 1; i <= N; i++) {
            let t = a + b;
            a = b;
            b = t;
            if (b > N) break;
            if (b % 2 !== 0 || b === N) arr.push(b);
        }
    }

    for (let ele of arr) {
        sum += ele;
    }

    return sum;

}

console.log(sumFibs(4));
console.log(sumFibs(75025));

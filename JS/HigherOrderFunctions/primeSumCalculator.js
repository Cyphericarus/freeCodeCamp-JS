function sumPrimes(N) {
    if (N === 0) return 0

    if (N === 1) return `INVALID VALUE: 1, as 1 is neither Prime nor Composite.`;

    const start = 2;
    const end = N;

    let range = Array.from({ length: end - start + 1 }, (_, cur) => start + cur);

    let primes = range.filter(x => {
        let comp = false;

        for (let i = 2; i <= Math.sqrt(x); i++) {
            if (x % i === 0)
                comp = true;
        }

        return !comp;
    });

    return primes.reduce((sum, cur) => sum + cur);
}

console.log(sumPrimes(10));
console.log(sumPrimes(0));
console.log(sumPrimes(997));
console.log(sumPrimes(1));


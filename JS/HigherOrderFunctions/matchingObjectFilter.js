const x = [
    { first: "Romeo", last: "Montague" },
    { first: "Mercutio", last: null },
    { first: "Tybalt", last: "Capulet" },
    { first: "Tybalt", middle: "Tony", last: "Capulet" }
];

const src = { last: "Capulet" };


function whatIsInAName(x, src) {

    const ntries = x.map(ele => Object.entries(ele));
    const ntry = Object.entries(src);

    let finAr = [];

    for (const eles of ntries) {
        if (ntry.every(xp => {
            return eles.some(xt => (xp[0] === xt[0] && xp[1] === xt[1]))
        })) {
            let matched = {};
            eles.forEach(xy => {
                matched[xy[0]] = xy[1];
            });

            finAr.push(matched);
        }

    }
    return finAr;
}
    
console.log();
console.log(whatIsInAName(x, src));
console.log();
console.log(whatIsInAName([{ first: "Romeo", last: "Montague" }, { first: "Mercutio", last: null }, { first: "Tybalt", last: "Capulet" }], { last: "Capulet" }));
console.log();
console.log(whatIsInAName([{ "a": 1, "b": 2, "c": 3 }], { "a": 1, "b": 9999, "c": 3 }));
console.log();
console.log(whatIsInAName([{ "apple": 1, "bat": 2 }, { "apple": 1 }, { "apple": 1, "bat": 2, "cookie": 2 }, { "bat": 2 }], { "apple": 1, "bat": 2 }));









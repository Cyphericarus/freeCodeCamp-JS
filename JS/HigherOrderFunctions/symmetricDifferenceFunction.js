const arrayA = ["diamond", "stick", "apple"];
const arrayB = ["stick", "emerald", "bread"];

// -------- without using filter() method

function diffArray1 (arrA, arrB) {
    let combArr = arrA.concat(arrB);

    let freq = combArr.reduce ( (acc, cur) => {
        if(acc.hasOwnProperty(cur))
            acc[cur] += 1;
        else
            acc[cur] = 1;
        return acc;
    }, {});

    let finArr = new Array();

    for(let prop in freq) {
        if(freq[prop] === 1)
            finArr.push(prop);
    }

    return finArr;
}

console.log(diffArray1(arrayA, arrayB));


//  --------------- using filter() method

function diffArray (ar1, ar2) {
    let combArr = ar1.concat(ar2);

    let filtered = combArr.filter(ele => {
        return combArr.indexOf(ele) === combArr.lastIndexOf(ele);
    });

    return filtered;
}

console.log(diffArray(arrayA, arrayB));

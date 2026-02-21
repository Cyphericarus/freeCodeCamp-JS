const bouncer = array => {
    let resultArr = [];

    for (let ele of array) {
        if (ele === false || ele === null || ele === 0 || ele === "" || ele === undefined || Number.isNaN(ele))
            continue;
        resultArr.push(ele);
    }
    return resultArr;
}

console.log(bouncer([false, null, 0, NaN, undefined, ""]))
console.log(bouncer([7, "ate", "", false, 9]));
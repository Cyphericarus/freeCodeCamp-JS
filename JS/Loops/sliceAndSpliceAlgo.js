const frankenSplice = (arr1, arr2, ind) => {
    let resArr = arr2.slice(0, ind);

    for(let ele of arr1) {
        resArr.push(ele);
    }

    for(let i = ind; i <= arr2.length-1; i++) {
        resArr.push(arr2[i]);
    }

    return resArr;
}

console.log(frankenSplice([1, 2, 3], [4, 5], 1));
console.log(frankenSplice([1, 2], ["a", "b"], 1));
console.log(frankenSplice(["claw", "tentacle"], ["head", "shoulders", "knees", "toes"], 2));

const largestOfAll = array => {

    let resArr = [];


    for (let subArr of array) {
        let max = subArr[0];
        for (let ele of subArr) {
            if (ele > max)
                max = ele;
        }
        resArr.push(max);
    }
    return resArr;
}
console.log(largestOfAll([[13, 27, 18, 26], [4, 5, 1, 3], [32, 35, 37, 39], [1000, 1001, 857, 1]]));
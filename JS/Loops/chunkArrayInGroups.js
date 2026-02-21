function chunkArrayInGroups(array, maxLen) {

    let reset = 0;
    let subArray = [];
    let arrArray = [];

    for (let ele of array) {
        subArray.push(ele);
        reset++;

        if (reset === maxLen) {
            arrArray.push([...subArray]);
            reset = 0;
            subArray = [];
        }
    }

    if(subArray.length > 0) {
            arrArray.push([...subArray]);
        }

    return arrArray;
}

console.log(chunkArrayInGroups(["a", "b", "c", "d"], 3));

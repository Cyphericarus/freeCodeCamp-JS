const pairElement = input => {
    let resArr = [];

    for (let char of input) {

        let arr = [];       
        arr.push(char);

        if (char === 'A') {
            arr.push('T');
        }
        else if (char === 'T') {
            arr.push('A');
        }
        else if (char === 'C') {
            arr.push('G');
        }
        else if (char === 'G') {
            arr.push('C');
        }

        resArr.push(arr);
    }

    return resArr;
}

console.log(pairElement("ATCGA"));


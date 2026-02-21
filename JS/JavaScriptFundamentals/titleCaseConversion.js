function titleCase(string) {
    string = string.toLowerCase();
    let result = '';
    let spaceInd;
    for (let i = 0; i <= string.length - 1; i++) {
        if (i === 0) result += string[0].toUpperCase();
        if (string[i] === ' ') {
            spaceInd = i + 1;
        }
        if (i === spaceInd) result += string[i].toUpperCase();
        if (i !== 0 && i !== spaceInd) {
            result += string[i];
        }
    }
    return result;
}

console.log(titleCase("I'm a little tea pot"));
console.log(titleCase("sHoRt AnD sToUt"));
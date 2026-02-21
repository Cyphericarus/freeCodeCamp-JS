// const fearNotLetter = string => {
//     const alphabetString = "abcdefghijklmnopqrstuvwxyz";

//     if (string.length === alphabetString && string[0] === alphabetString[0] && string[string.length - 1] === alphabetString[alphabetString.length - 1]) {
//         return undefined;
//     }

//     const startInd = alphabetString.indexOf(string[0]);
//     const subString = alphabetString.slice(startInd, startInd + string.length);

//     for (let i = 0; i <= string.length - 1; i++) {
//         if (string[i] !== subString[i]) {
//             return subString[i];
//         }

//     }

//     return undefined;
// }

const fearNotLetter = (string) => {
    for (let i = 0; i <= string.length - 1; i++)
        if (string.charCodeAt(i + 1) - string.charCodeAt(i) > 1)
            return String.fromCharCode(string.charCodeAt(i) + 1);
    return undefined;
};

console.log(fearNotLetter("abce"));
console.log(fearNotLetter("abcdefghjklmno"));
console.log(fearNotLetter("bcdf"));
console.log(fearNotLetter("stuw"));
console.log(fearNotLetter("abcdefghijklmnopqrstuvw"));

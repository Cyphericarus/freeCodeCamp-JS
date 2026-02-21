function getPunctuationCount(sentence) {
    const letters = "aeioubcdfghjklmnpqrstvwxyz ";
    let count = 0;

    for (let char of sentence.toLowerCase()) {
        if (!letters.includes(char)) {
            count++;
            console.log(char + count);
        }
    }
    return count;
}

console.log(getPunctuationCount("What's going on here?"));
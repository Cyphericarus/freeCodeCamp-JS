function getConsonantCount(sentence) {
    const vowels = "bcdfghjklmnpqrstvwxyz";
    let count = 0;

    for (let char of sentence.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

console.log(getConsonantCount("Coding is fun"));

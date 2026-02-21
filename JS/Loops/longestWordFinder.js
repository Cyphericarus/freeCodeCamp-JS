function findLongestWordLength(sentence) {
    let longestWord = "";
    const lowerCaseSentence = sentence.toLowerCase();
    const wordArray = lowerCaseSentence.trim().split(' ');
    let len = 0;
    for (let word of wordArray) {
        if (word.length > len) {
            len = word.length;
            longestWord = word;
        }
    }
    return longestWord;
}

console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog"));
function getWordCount(sentence) {
    if (sentence.trim() === '') {
        return 0;
    }

    const words = sentence.trim().split(' ');
    let count = 0;

    for (const word of words) {
        if (word !== '') {
            count++;
        }
    }

    return count;
}

const wordCount = getWordCount("When are you gonna start learning to code?");
console.log(`Words Count: ${wordCount}`);
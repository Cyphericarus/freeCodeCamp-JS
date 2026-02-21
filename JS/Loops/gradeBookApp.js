const getAverage = testScores => {
    let sum = 0;
    let average = 0;
    for (let score of testScores) {
        sum += score;
    }
    average = sum / testScores.length;
    return average;
}

const getGrade = score => {
    if (score === 100) return 'A+';
    else if (score >= 90 && score <= 99) return 'A';
    else if (score >= 80 && score <= 89) return 'B';
    else if (score >= 70 && score <= 79) return 'C';
    else if (score >= 60 && score <= 69) return 'D';
    else return 'F';
}

const hasPassingGrade = score => {
    let grade = getGrade(score);
    return grade === 'F' ? false : true;
}

function studentMsg(testScores, score) {
    let average = getAverage(testScores);
    let grade = getGrade(score);

    return hasPassingGrade(score) ? `Class average: ${average}. Your grade: ${grade}. You passed the course.` : `Class average: ${average}. Your grade: ${grade}. You failed the course.`
}

console.log(studentMsg([92, 88, 12, 77, 57, 100, 67, 38, 97, 89], 37));
console.log(studentMsg([15, 25, 35, 45, 55, 60, 70, 60], 75));
console.log(hasPassingGrade(37));
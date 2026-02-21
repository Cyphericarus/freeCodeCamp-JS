const pyramid = (char, rows, isInverted) => {
    let result = '';
    let x = 1;
    for (let i = 0; i < rows; i++) {
        let spaces = isInverted ? " ".repeat(i) : " ".repeat(rows - i - 1);
        let chars = isInverted ? char.repeat(2 * rows - x) : char.repeat(2 * i + 1);
        result =  i !== rows-1 ? result + '\n' + spaces + chars :  result + '\n' + spaces + chars + '\n';
        x+=2;
    }
    return result;
}

console.log(pyramid("x", 4, true));
console.log(pyramid('*', 4, false));

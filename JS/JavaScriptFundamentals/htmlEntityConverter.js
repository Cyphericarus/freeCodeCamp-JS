const convertHTML = input => {
    let result = '';
    for (let char of input) {
        if (char === '&')
            result += '&amp;';
        else if (char === '<')
            result += '&lt;';
        else if (char === '>')
            result += '&gt;';
        else if (char === '"')
            result += '&quot;';
        else if (char === "'")
            result += '&apos;'
        else
            result += char;
    }
    return result;
}

console.log(convertHTML("Sixty > twelve"));
console.log(convertHTML('Stuff in "quotation marks"'));
console.log(convertHTML("Dolce & Gabbana"));    
console.log(convertHTML("Hamburgers < Pizza < Tacos"));




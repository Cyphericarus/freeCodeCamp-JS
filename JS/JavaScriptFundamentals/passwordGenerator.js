const randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';

const generatePassword = function (passwordLength) {
    let password = '';
    const min = 0;
    const max = randomChars.length - 1;
    let randomIndex;

    for (let i = 1; i <= passwordLength; i++) {
        randomIndex = Math.floor(Math.random() * (max - min + 1)) - min;
        password += randomChars[randomIndex];
    }
    return password;
}

let password = generatePassword(18);
console.log(`Generated password: ${password}`);

const student = {
    name: 'raju',
    age: 22,
    loc: "India"
}

for (let val in student) {
    console.log(val);
    console.log(student[val]);
}

console.log();  

const person = {
    name: 'John',
    age: 30,
    address: {
        street: '123 Main St',
        city: 'Anytown',
        state: 'CA'
    }
};

for (const prop in person) {
    const isObject = obj => {
        return typeof obj === 'object' && !Array.isArray(obj) && obj !== null;
    }

    if (isObject(person[prop])) {
        for (const nestedProp in person[prop]) {
            console.log(person[prop][nestedProp]);
        }
    }
    else {
        console.log(person[prop]);
    }
}


const result = "  Hello, World!  ";

console.log(result.trim().toLowerCase().split());

// ------------------------------------------

const transactions = [
    { amount: 100, type: "credit" },
    { amount: 20, type: "cash" },
    { amount: 150, type: "credit" },
    { amount: 50, type: "cash" },
    { amount: 75, type: "credit" }
];

const op = transactions.filter(ele => ele.type === 'credit')
    .map(ele => ele.amount *= 1.1)
    .reduce((sum, amt) => sum + amt, 0);

console.log(op);

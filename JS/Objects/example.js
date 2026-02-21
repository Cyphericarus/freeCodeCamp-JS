import data from "./example.json" with { type: "json" };

console.log(data.name);
console.log(data.age);
console.log(data.color);
console.log(data["list of skills"]);
console.log(data["list of skills"][0]);
console.log(data["age"]);

console.log(data);

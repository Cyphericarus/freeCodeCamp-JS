const company = {
    name: "Oscorp",
    building: "Oscorp Tower",
    location: "New York"
}

const jsonString1 = JSON.stringify(company);
console.log(jsonString1);
// result: {"name":"Oscorp","building":"Oscorp Tower","location":"New York"}

const jsonString2 = JSON.stringify(company, ["name", "location"]);
console.log(jsonString2);
// result: only mentioned values with keys
// {"name":"Oscorp","location":"New York"}

const jsonString3 = JSON.stringify(company, null, 3);
console.log(jsonString3);
/*
result: json with spaces of 3 after each pair
{
   "name": "Oscorp",
   "building": "Oscorp Tower",
   "location": "New York"
}
*/

const jsonString = '{"name":"John","age":30,"isAdmin":true}';
const userObj = JSON.parse(jsonString);
console.log(userObj);
console.log(userObj.name);

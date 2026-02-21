const repeatStringNumTimes = (string, times) => {
  if (times <= 0) return "";

  let result = "";

  for (let i = 0; i < times; i++) {
    result += string;
  }
  return result;
};

console.log(repeatStringNumTimes("Hello", 4));

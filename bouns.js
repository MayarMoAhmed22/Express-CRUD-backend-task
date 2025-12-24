function checkPrefix(str) {
  let prefix = str[0];
  for (let i = 1; i < str.length; i++) {
    while (!str[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (prefix === "") {
        return '""' ;
      }
    }
  }
  return prefix;
}
const str = ["dog", "racecar", "car"];
let val = checkPrefix(str);
console.log(val);

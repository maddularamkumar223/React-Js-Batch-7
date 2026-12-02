// let details = (username, email, ...rest) => {
//   console.log(username);
//   console.log(email);
//   console.log(rest);
// };

// details("ram", "ram@gmil.com", 1234567890, "HYD");

// let arr = [1, 2, 3, 4, 5, 6];
// let arr1 = [7, 8, 9, 0];

// let arr2 = arr.concat(arr1);
// console.log(arr2);

// let arr3 = [...arr, ...arr1];
// console.log(arr3)

let str = "I am a string";

// console.log(str.split())
// console.log(str.split(" "))
// console.log(str.split(""))

// console.log([...str])

let count = 0;
let v = "aeiouAEIOU";
for (let i = 0; i < str.length; i++) {
  if (v.includes(str[i])) {
    // console.log(str[i])
    count++;
  }
}
console.log(count);

let countV = [...str].filter((value) => v.includes(value)).length;
console.log(countV);

let details = {
  name: "Ram",
  email: "ram@gmail",
  mobileNo: 1234567890,
};

let address = {
  place: "HYD",
  area: "Ammerpet",
};

let finalDetails = { ...details, ...address };
console.log(finalDetails);

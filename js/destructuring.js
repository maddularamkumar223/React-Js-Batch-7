// let shifting = [
//   "clothes",
//   "footwear",
//   "books",
//   "laptop",
//   "snacks",
//   "soap",
//   ["chargers", "Medical"],
// ];

// let [a, b, c, d, e, f, g] = shifting;
// console.log(b);
// console.log(d);
// console.log(g);

// // let [clothes, , , , snacks, soap] = shifting;
// // let [clothes,...rest] = shifting;
// // console.log(snacks)
// // console.log(soap)
// // console.log(rest)

// let [clothes, , , , ,, [,medical]] = shifting;
// console.log(medical)



let details = {
  name:"Ravi",
  age:23,
  address:{
    place:"HYD",
    area:"Ammerpet"
  }
}

console.log(details.address.place)

// let {name,age,address} = details
// let {place,area} = address
// console.log(address)
// console.log(age)
// console.log(place)

let {address:{place,area}} = details 
console.log(place)
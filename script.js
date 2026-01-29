// Given an array of users:

const users = [
  { name: "Alice", age: 22 },
  { name: "Bob", age: 30 },
  { name: "Zain", age: 39 },
  { name: "Charlie", age: 25 },
];

// 1. Find users older than 25

// function older() {
//   var newArray = [];
//   for (let i = 0; i < users.length; i++) {
//     const element = users[i];
//     if (element.age > 25) {
//       newArray.push(element)

//     }

//   }
//   return newArray;

// }
//  console.log(older());


// 2nd solution
// var newArray = users.filter(function (item) {
//   return item.age > 25;
// });
// console.log(newArray);



// 2. Get an array of names only

// const namesArray = users.map(function (elem) {
//   return elem.name;
// });
// console.log(namesArray);  


// 3. Calculate average age

const totalAge = users.reduce(function (sum, user) {
  return sum + user.age;
},0);
const averageAge = totalAge/users.length
console.log(averageAge);

// End






const treasures = [
  { location: "Forest", gold: 50, found: true },
  { location: "Cave", gold: 100, found: false },
  { location: "River", gold: 30, found: true },
];

// 1. get total gold collected

// const total = treasures.reduce(function (sum, item) {
//   return sum += item.gold;
// },0);
// console.log(total);



// 2. list only found treasures

// const foundList = treasures.filter(function (item) {
//   return item.found;
// });
// console.log(foundList);




// 3. mark all true
const chan = treasures.map(function (item) {
  if (item.found === false) {
    item.found = true;
  }
  return item;
});
console.log(chan);

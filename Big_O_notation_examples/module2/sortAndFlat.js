const fruits = [
  "apple",
  "banana",
  "cherry",
  "date",
  "elderberry",
  "fig",
  "grape",
];

fruits.sort((a, b) => b.localeCompare(a));

console.log(fruits);

const arrayOfArrays = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

const flatArray = arrayOfArrays.flat(Infinity);

console.log(flatArray);

// // const obj = {
// //   obj1: { name: "Sayem", age: 20 },
// //   "obj 2": { school: "BUET" },
// // };

// //Creating a MAP with object `key-value` pair
// const map1 = new Map();
// map1.set({ userId: 1, userName: "Sayem" }, { balance: 1200, currency: "BDT" });
// // console.log(map1);

// //Size of the MAP
// // console.log(map1.size);

// // Clearing a MAP
// // map1.clear();
// // console.log(map1);

// // console.log(map1.has({ userId: 1, userName: "Sayem" }));

// map1.forEach((value, key) => console.log((key.userName = "Sayem 2")));

const user1 = { userId: 1, userName: "Sayem" };
const user2 = { userId: 2, userName: "John" };
const user3 = { userId: 3, userName: "Jane" };

const map2 = new Map();
map2.set(user1, { balance: 1200, currency: "BDT" });
map2.set(user2, { balance: 1500, currency: "USD" });
map2.set(user3, { balance: 2000, currency: "EUR" });

for (let key of map2.keys()) {
  console.log(key.userName);
}

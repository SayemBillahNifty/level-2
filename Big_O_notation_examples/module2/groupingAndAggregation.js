const surveyResponse = [
    "A", "B", // Original items
    "C", "A", "D", "B", "B", "A", "C", "D", 
    "D", "B", "C", "A", "A", "C", "B", "D", 
    "B", "A", "C", "D"
  ];

  const output = surveyResponse.reduce((agg, rating) => {
    if(agg[rating]) {
        agg[rating] = agg[rating] + 1;
    } else {
        agg[rating] = 1
    }
    return agg;
  }, {})

// console.log(output);


const sale = [
    { category: "Electronics", item: "Laptop", price: 1200, quantity: 1 },
    { category: "Clothing", item: "T-Shirt", price: 25, quantity: 3 },
    { category: "Electronics", item: "Headphones", price: 150, quantity: 2 },
    { category: "Home", item: "Coffee Maker", price: 80, quantity: 1 },
    { category: "Clothing", item: "Jeans", price: 60, quantity: 2 },
    { category: "Electronics", item: "Mouse", price: 30, quantity: 5 },
    { category: "Home", item: "Table Lamp", price: 45, quantity: 2 },
    { category: "Clothing", item: "Socks", price: 10, quantity: 10 },
    { category: "Electronics", item: "Monitor", price: 300, quantity: 1 },
    { category: "Home", item: "Pillow", price: 20, quantity: 4 }
  ];

const group = sale.reduce((table, sale) => {
const {category, price, quantity} = sale

if (!table[category]){
    table[category] = {totalRevenue: 0, totalQuantity: 0}
}
table[category].totalRevenue += price * quantity
table[category].totalQuantity += quantity

return table
},{})

console.log(group)
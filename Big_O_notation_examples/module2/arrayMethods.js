const rawApiData = [
  {
    id: 101,
    productName: "Wireless Mouse",
    category: "Electronics",
    price: 19.99,
    rating: 4.3,
    stock: 120,
  },
  {
    id: 102,
    productName: "Mechanical Keyboard",
    category: "Electronics",
    price: 79.5,
    rating: 4.7,
    stock: 48,
  },
  {
    id: 103,
    productName: "Stainless Steel Water Bottle",
    category: "Home & Kitchen",
    price: 14.25,
    rating: 4.5,
    stock: 230,
  },
  {
    id: 104,
    productName: "Yoga Mat",
    category: "Sports",
    price: 24.0,
    rating: 4.2,
    stock: 85,
  },
  {
    id: 105,
    productName: "LED Desk Lamp",
    category: "Home & Kitchen",
    price: 32.99,
    rating: 4.4,
    stock: 64,
  },
  {
    id: 106,
    productName: "Noise Cancelling Headphones",
    category: "Electronics",
    price: 129.99,
    rating: 4.6,
    stock: 25,
  },
  {
    id: 107,
    productName: "Coffee Grinder",
    category: "Home & Kitchen",
    price: 39.95,
    rating: 4.1,
    stock: 42,
  },
  {
    id: 108,
    productName: "Running Shoes",
    category: "Sports",
    price: 59.99,
    rating: 4.0,
    stock: 37,
  },
  {
    id: 109,
    productName: "Denim Jacket",
    category: "Clothing",
    price: 49.99,
    rating: 4.2,
    stock: 18,
  },
  {
    id: 110,
    productName: "Graphic T-Shirt",
    category: "Clothing",
    price: 12.99,
    rating: 3.9,
    stock: 150,
  },
  {
    id: 111,
    productName: "Paperback Notebook",
    category: "Stationery",
    price: 4.75,
    rating: 4.4,
    stock: 500,
  },
  {
    id: 112,
    productName: "Gel Pen Set (10-pack)",
    category: "Stationery",
    price: 6.5,
    rating: 4.1,
    stock: 210,
  },
  {
    id: 113,
    productName: "Ceramic Dinner Plate Set",
    category: "Home & Kitchen",
    price: 44.99,
    rating: 4.3,
    stock: 16,
  },
  {
    id: 114,
    productName: "Bluetooth Speaker",
    category: "Electronics",
    price: 34.99,
    rating: 4.2,
    stock: 73,
  },
  {
    id: 115,
    productName: "Electric Toothbrush",
    category: "Personal Care",
    price: 27.99,
    rating: 4.5,
    stock: 52,
  },
];

const topElectronicProducts = rawApiData
  .filter((item) => item.category == "Electronics")
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 3)
  .map((item) => {
    ({ name: item.productName });
  });

console.log(topElectronicProducts);

// // Instructions:
// Write a function calculateTotal that takes a CartItem object.
// Use Destructuring to extract properties.
// If quantity is missing, ensure the calculation treats it as 1.
// Return the total cost (price * quantity).


type CartItem = {
    name: string;
    price: number;
    quantity?: number;
};

const calculateTotal = (CartItem: CartItem): any => {
    const { name, price, quantity } = { ...CartItem }
    const total = quantity ? price * quantity : price * 1;
    return total;

}

console.log(calculateTotal({ name: 'A', price: 200, quantity: 5 }))

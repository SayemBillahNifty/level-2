let array1 = ["apple", "banana", "cherry", true]; // implicitly typed array

let array2: string[] = ["apple", "banana", "cherry"] // explicitly typed array of strings

let array3: (string | number)[] = ["apple", "banana", "cherry", 1, 2, 3] // explicitly typed array of strings and numbers

let array4: [number, number, number] = [1, 2, 3] // tuple

const userName: { fName: string; mName?: string; lName: string } = { fName: "Sayem", lName: "Adiat" } // object. mName is optional

const z: "sayem" = "sayem" // literal type (value must be "sayem")


const userName2: { readonly fName: string; mName?: string; lName: string } = { fName: "Sayem", lName: "Adiat" } // readonly property - can't be changed after initialization - access modifier

// function with return type
function add(a: number, b: number): number {
    return a + b
}

// object with a function inside

const poorMan: { name: string, age: number, balance: number, addBalance: (money: number) => number } = {
    name: "Sayem",
    age: 20,
    balance: 100,
    addBalance(money) {
        return this.balance + money
    }
}

poorMan.addBalance(100)

// types in iterator
const numbers: number[] = [1, 2, 3, 4, 5]

const squareNumbers: number[] = numbers.map((item: number): number => item * item)


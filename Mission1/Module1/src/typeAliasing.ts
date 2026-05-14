type User = {
    name: string,
    age: number,
    gender: "Male" | "Female"
}

const user1: User = {
    name: "Sayem",
    age: 23,
    gender: "Male"
}

const user2: User = {
    name: "Raya",
    age: 21,
    gender: "Female"
}

type Name = string
const personName: Name = "Sayem"

type AddFunc = (num1: number, num2: number) => number;

const addFunction: AddFunc = (num1, num2) => num1 + num2
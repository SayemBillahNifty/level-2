// interface only works with object and array, function type data

interface Human {
    name: string,
    age: 20
}

interface HumanWithFood extends Human {
    food: "Carnivore" | "Veg"
}

const sayem: HumanWithFood = {
    name: "Sayem",
    age: 20,
    food: "Carnivore"
}

// Array

interface Ifriends {
    [index: number]: number | string // here we are just definiing that the index is a number, and the value of the index is num or str
}

const myFriends: Ifriends = [1, 2, 3]

// functiona

interface AddFunction { (num1: number, num2: number): number }
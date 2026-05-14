// Problem 1

function filterEvenNumbers(arrayOfNumber: number[]): number[] {
    return arrayOfNumber.filter((item: number) => item % 2 == 0)
}

console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 22.22]))


// Problem 2

function reverseString(str: string) {
    const reversed = str.split("").reverse().join("");
    return reversed

}

console.log(reverseString("typescript"))

// Problem 3

type Alphanumeric = string | number;

function checkType(item: Alphanumeric) {
    if (typeof item == "string") {
        console.log("String")
    } else if (typeof item == "number") {
        console.log("Number")

    } else {
        console.log("Not a String, Not a number")
    }
}

checkType("Sayem")

// Problem 4

// Sample Input:
type User = { id: number, name: string, age: number }

const user: User = { id: 1, name: "John Doe", age: 21 };

function getProperty(user: User, key: keyof User) {
    if (key in user) {
        console.log(user[key])
    }
}

getProperty(user, "name");

// Problem 5

interface Book {
    title: string,
    author: string,
    publishedYear: number
}

function toggleReadStatus(book: Book): & { isRead: boolean } {
    return { ...book, isRead: true }
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
console.log(toggleReadStatus(myBook));

// Problem 6

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;
    constructor(name: string, age: number, grade: string) {
        super(name, age)
        this.grade = grade
    }
    getDetails() {
        console.log(`Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`)
    }
}

const student = new Student("Alice", 20, "A");
student.getDetails();

// Problem 7

type A = number[]

function getIntersection(arr1: A, arr2: A) {
    return arr1.filter((item: number) => arr2.includes(item))
}

console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7, 1]))
class Parent {
    name: string;
    age: number;
    address: string;

    constructor(name: string, age: number, address: string) {
        this.name = name; //common
        this.age = age; //common
        this.address = address //common
    }
    getSleep(hour: number) { //common
        console.log(`${this.name} ${hour} ghonta ghumay`)
    }
}

class Student extends Parent {

}

const student1 = new Student("Sayem", 20, "Dhaka")

student1.getSleep(13)

class Teacher extends Parent {

    designation: string; // own property

    constructor(name: string, age: number, address: string, designation: string) {
        super(name, age, address) // super always shobar age call dite hobe

        this.designation = designation
    }
    takeClass(hour: number) { // own property
        console.log(`${this.name} ${hour} ghonta class ney`)
    }
}

const teacher1 = new Teacher("Smart Teacher", 25, "Dhaka", "Professor")

teacher1.takeClass(4)

// Jokhon Teacher parent ke extend korte jay, dekha jay Teacher er kache already ekta constructor ache ebong nijder property ache. tai jodi Teacher...Parent er constructor and property user korte jay, taile Parents er oi property, jemon ( name, age and address ) abar Teacher er constructor e receive korte hobe, and then super() er vitore ogula pass korte hobe.
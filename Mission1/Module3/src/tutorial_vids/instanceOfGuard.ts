class Person {
    name: string;

    constructor(name: string) {
        this.name = name
    }
    getSleep(hour: number) {
        console.log(`${this.name} sleep ${hour} hour`)
    }
}

class Student extends Person {
    constructor(name: string) {
        super(name)
    }
    doStudy(hour: number) {
        console.log(`${this.name} studies ${hour} hour`)
    }
}

class Teacher extends Person {
    constructor(name: string) {
        super(name)
    }
    takeClasses(hour: number) {
        console.log(`${this.name} take classes ${hour} hour`)
    }
}

// FUnction GUARD
const isStudent = (user: Person) => { // return true or false
    return user instanceof Student
}
const isTeacher = (user: Person) => { // return true or false 
    return user instanceof Teacher
}


const getUserInfo = (user: Person) => {
    if (isStudent(user)) {
        user.doStudy(6)
    } else if (isTeacher(user)) {
        user.takeClasses(10)
    } else {
        user.getSleep(8)
    }
}

const student1 = new Student("Sayem Billah")
const teacher1 = new Teacher("Saleh Ahmed")

getUserInfo(student1)
getUserInfo(teacher1)


// Create sample users (a Student and a Teacher) and pass them to getUserInfo()
// to demonstrate runtime type narrowing via `instanceof` guards:
// - Student -> doStudy()
// - Teacher -> takeClasses()
// Instructions:
// Create a new type Employee that combines Person and JobDetails.
// Write a function getProfile that accepts an Employee.
// Return a string: "Name: [name], Role: [role]".


type Person = { name: string; age: number };
type JobDetails = { role: string; salary: number };

type Employee = Person & JobDetails

function getProfile(person: Employee) {
    return `Name: ${person.name}, Role: ${person.role}`
}

console.log(getProfile({ name: "Sayem", age: 26, role: "Jr Software Developer", salary: 50000 }))
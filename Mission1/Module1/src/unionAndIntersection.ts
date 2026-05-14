// union

type Roles = "Admin" | "User" | "Manager"

const getDashboard = (role: Roles) => console.log(role)

// intersection

type A = { name: string, race: string }
type B = { age: number, weight: number }

type C = A & B

const human: C = {
    name: 'Sayem',
    age: 22,
    race: "White",
    weight: 67
}
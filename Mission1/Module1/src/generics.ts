// Array
type GenericArray<value> = Array<value>

const array1: GenericArray<string> = ['a', 'b', 'c']
const array2: GenericArray<number> = [1, 2, 3]

type GenericArray2<A, B> = [A, B]

const array3: GenericArray2<string, string> = ['A', 'B']

// array of objects
const userObject: Array<{ name: string, age: number }> = [
    { name: "sayem", age: 20 },
    { name: "billah", age: 16 }
]
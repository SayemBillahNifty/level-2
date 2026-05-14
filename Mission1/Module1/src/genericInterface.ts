interface ArrayInterface<T> {
    name: string,
    age: number,
    height: T
}

const human: ArrayInterface<string> = {
    name: "Sayem",
    age: 20,
    height: "6 feet"
}
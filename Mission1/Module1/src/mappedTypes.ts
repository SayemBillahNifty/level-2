//MAP

const arrayOfNumber: number[] = [1, 2, 3, 4]
const arrayOfString: string[] = ["1", "2", "3"]

const arrayOfStringByMap: string[] = arrayOfNumber.map((num) => num.toString())

// map with type

type Area = {
    height: number,
    width: number
}
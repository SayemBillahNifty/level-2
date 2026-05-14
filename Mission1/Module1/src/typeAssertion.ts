let a: any;

a = 'Sayem';

(a as string).length // changed type and now it can suggest methods

const kgConverter = (input: number | string): string | number | undefined => {
    if (typeof input === "string") {
        return Number(input) * 1000
    }
    else if (typeof input === "number") {
        return input * 1000
    }
}

console.log(kgConverter(2))
console.log(kgConverter('2'))
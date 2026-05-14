// null — a value meaning "no object"; often combined with other types
const maybeName: string | null = null
const nameOrEmpty = maybeName ?? "(none)"

// never — no possible value: unreachable code, exhaustive checks, or impossible unions
function fail(message: string): never {
    throw new Error(message)
}

function assertNever(x: never): never {
    throw new Error(`Unexpected: ${x}`)
}

type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number }
function area(s: Shape): number {
    switch (s.kind) {
        case "circle":
            return Math.PI * s.r * s.r
        case "square":
            return s.side * s.side
        default:
            return assertNever(s) // if a new Shape variant is added, TypeScript errors here
    }
}

// unknown — any value, but you must narrow before using it (safer than `any`)
function parseJson(input: string): unknown {
    return JSON.parse(input)
}

const raw = parseJson('{"x": 1}')
if (typeof raw === "object" && raw !== null && "x" in raw) {
    const x = (raw as { x: unknown }).x
    if (typeof x === "number") {
        console.log(x + 1) // 2
    }
}

console.log({ nameOrEmpty, circleArea: area({ kind: "circle", r: 2 }) })

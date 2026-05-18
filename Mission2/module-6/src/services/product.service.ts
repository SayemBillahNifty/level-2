import * as path from 'path';
import * as fs from 'fs';
const filePath = path.join(process.cwd(), "./src/database/db.json")

export const readProducts = () => {
    const products = fs.readFileSync(filePath, "utf-8")
    // File contents are JSON text; JSON.parse converts that string into JS values (here, the products array).
    return JSON.parse(products)
}

export const insertProducts = (payload: any) => {
    // writeFileSync only accepts a string or Buffer, not a plain object/array.
    // JSON.stringify turns the in-memory data into JSON text on disk so readProducts() can JSON.parse it back.
    fs.writeFileSync(filePath, JSON.stringify(payload))
}
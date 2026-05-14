import * as path from 'path';
import * as fs from 'fs';
const filePath = path.join(process.cwd(), "./src/database/db.json")

export const readProducts = () => {
    const products = fs.readFileSync(filePath, "utf-8")
    // console.log(products)
    return JSON.parse(products)
}
import { IncomingMessage, ServerResponse } from 'http'
import { insertProducts, readProducts } from '../services/product.service';
import { IProduct } from '../types/product.type'
import { parseBody } from '../utility/parseBody';

export const productController = async (req: IncomingMessage, res: ServerResponse) => {
    const url = req.url;
    const method = req.method
    const urlParts = url?.split("/") // SPLITTING PRODUCT ID FROM URL
    const id = urlParts && urlParts[1] === "products" ? Number(urlParts[2]) : null;
    // console.log("this is the ID: ", id)
    if (url === "/products" && method === "GET") { // GET ALL PRODUCTS
        // const products = [{ id: 1, name: "product1" }]
        const products = readProducts()
        res.writeHead(200, { "content-type": "application/json" })
        res.end(JSON.stringify({ message: "Products retrived successfully", data: { products } }))
    } else if (method === "GET" && id !== null) { // GET SINGLE PRODUCT
        const products = readProducts()
        const product = products.find((p: IProduct) => p.id === id)
        res.writeHead(200, { "content-type": "application/json" })
        res.end(JSON.stringify({ message: "Product retrived successfully", data: { product } }))
    } else if (method === "POST" && url === "/products") {
        const body = await parseBody(req)
        const products = readProducts()
        const newProduct = {
            id: Date.now(),
            ...body
        }
        products.push(newProduct)
        insertProducts(products)
        console.log(products)

        res.writeHead(200, { "content-type": "application/json" })
        res.end(JSON.stringify({ message: "Products created successfully", data: newProduct }))
    }
}
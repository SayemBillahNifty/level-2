import { IncomingMessage, ServerResponse } from 'http'
import { insertProducts, readProducts } from '../services/product.service';
import { IProduct } from '../types/product.type'
import { parseBody } from '../utility/parseBody';
import { sendResponse } from '../utility/sendResponse';

export const productController = async (req: IncomingMessage, res: ServerResponse) => {
    // res.end() only accepts string/Buffer; JSON.stringify turns response objects into JSON text for application/json.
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
        if (product) {
            res.writeHead(404, { "content-type": "application/json" })
            res.end(JSON.stringify({ message: "No product found" }))
        }
        sendResponse()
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
    } else if (method === "PUT" && id !== null) {
        const body = await parseBody(req)
        const products = readProducts()
        const index = products.findIndex((p: IProduct) => p.id === id)
        // console.log(index)
        if (index < 0) {
            res.writeHead(404, { "content-type": "application/json" })
            res.end(JSON.stringify({ message: "Product not found" }))
        }
        products[index] = {
            id: products[index].id,
            ...body
        }
        insertProducts(products)
        res.writeHead(200, { "content-type": "application/json" })
        res.end(JSON.stringify({ message: "Product updated succesfully", data: products[index] }))

    }
    else if (method === "DELETE" && id !== null) {
        const products = readProducts()
        const index = products.findIndex((p: IProduct) => p.id === id)
        if (index < 0) {
            res.writeHead(404, { "content-type": "application/json" })
            res.end(JSON.stringify({ message: "Product not found" }))
        }
        products.splice(index, 1)
        insertProducts(products)
        res.writeHead(200, { "content-type": "application/json" })
        res.end(JSON.stringify({ message: "Product deleted succesfully" }))
    }
}
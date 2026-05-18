import { IncomingMessage, ServerResponse } from 'http'
import { productController } from '../controllers/product.controller';

export const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
    // res.end() only accepts string/Buffer; JSON.stringify serializes JSON response bodies.
    const url = req.url;
    const method = req.method
    if (url === "/" && method === "GET") {
        // console.log("This is root route")
        res.writeHead(200, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ message: "This is root route" }))
    } else if (url?.startsWith("/products")) {
        productController(req, res)
    }
    else {
        res.writeHead(404, { 'content-type': 'application/json' })
        res.end(JSON.stringify({ message: `${url} is not a valid route` }))
    }
}
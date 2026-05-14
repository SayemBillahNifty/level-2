import { createServer, IncomingMessage, Server } from "http"
import { routeHandler } from "./routes/route"

const server: Server = createServer((req: IncomingMessage, res) => {
    routeHandler(req, res)
})

server.listen(5001, () => {
    console.log("Server is running on PORT 5001")
})
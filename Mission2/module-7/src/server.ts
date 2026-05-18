import express, { type Application, type Request, type Response } from "express"
import { Pool } from 'pg'
const app: Application = express()
const port = 3000;

// using Middleware JSON() that is parsing our raw body in json and puts inside req.body
app.use(express.json())
app.use(express.text()) // middleware for sending text in request bddy
app.use(express.urlencoded({ extended: true })) // middleware for sending encoded text in request bddy. by extended true, we tell it to decode nested objects as well.

// NeonDB connection
const pool = new Pool({
    connectionString: "postgresql://neondb_owner:npg_jY3hwMVWE7So@ep-wild-paper-aqoaaxi8-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
})
//get method
app.get('/', (req: Request, res: Response) => {
    // res.send('Hello from Express')
    res.status(200).json({
        "message": "Success",
        "author": "Sayem Billah"
    })
})

app.post('/', async (req: Request, res: Response) => {
    // console.log(req.body)
    const { name, password } = req.body;
    res.status(201).json({
        message: "Created",
        data: { name, password },
    })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

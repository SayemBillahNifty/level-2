import express, { type Application, type Request, type Response } from "express"
import { Pool } from 'pg'

const app: Application = express()

app.use(express.json())

const port = 3005

const pool = new Pool(
    {
        connectionString: "postgresql://neondb_owner:npg_jY3hwMVWE7So@ep-wild-paper-aqoaaxi8-pooler.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
    }
)

const initializeDB = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS newUsers(
        id SERIAL PRIMARY KEY,
        name VARCHAR(20),
        email VARCHAR(20) UNIQUE NOT NULL,
        password VARCHAR(20) UNIQUE NOT NULL,
        age INT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
        )
        `)
    console.log("Database is connected")
}

initializeDB()

app.get('/api/health', (req: Request, res: Response) => {
    res.status(200).json({
        message: "Server is up"
    })
})

app.get('/api/users', async (req: Request, res: Response) => {

    const result = await pool.query(`
        SELECT * FROM newUsers
        RETURNING *
        `)
    res.status(200).json({
        message: "Retrived all users succesfully",
        data: result.rows
    })
})

app.get('/api/users/:id', async (req: Request, res: Response) => {
    const { id } = req.params

    const result = await pool.query(`
        SELECT * FROM newUsers
        WHERE id=$1
        RETURNING *
        `, [id])

    res.status(200).json({
        message: "Server is up",
        data: result.rows[0]
    })
})

app.post('/api/users', (req: Request, res: Response) => {
    res.status(200).json({
        message: "Server is up"
    })
})


app.put('/api/users', (req: Request, res: Response) => {
    res.status(200).json({
        message: "Server is up"
    })
})

app.delete('/api/users', (req: Request, res: Response) => {
    res.status(200).json({
        message: "Server is up"
    })
})
import { Pool } from 'pg'
import config from "../config/index.js";

// NeonDB connection
export const pool = new Pool({
    connectionString: config.connection_string
})

// Initiating Database
export const initDB = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(20),
            email VARCHAR(20) UNIQUE NOT NULL,
             password TEXT NOT NULL,
             is_active BOOLEAN DEFAULT true,
             age INT,
             role VARCHAR(20) DEFAULT 'user',
             created_at TIMESTAMP DEFAULT NOW(),
             updated_at TIMESTAMP DEFAULT NOW()
            )`)

        await pool.query(`
            CREATE TABLE IF NOT EXISTS profiles(
            id SERIAL PRIMARY KEY,
            user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
            bio TEXT,
            address VARCHAR(20),
            phone VARCHAR(15),
            gender VARCHAR(10),
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )
            `)
        console.log("Database Connected successfully")
    } catch (error) {
        console.log(error)
    }
}

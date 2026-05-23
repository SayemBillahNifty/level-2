import bcrypt from "bcryptjs";
import { pool } from "../../db/index.js";
import jwt from 'jsonwebtoken'
import config from "../../config/index.js";

const loginUserIntoDB = async (payload: { email: string, password: string }) => {
    const { email, password } = payload;

    // 1. Check if the user exist
    const userData = await pool.query(`
        SELECT * FROM users WHERE email=$1
        `, [email])

    if (userData.rows.length === 0) {
        throw new Error("Invalid Credentials")
    }
    //2. If exist, get password from DB and compare password

    const user = userData.rows[0]
    const matchPassword = await bcrypt.compare(password, user.password)

    if (!matchPassword) {
        throw new Error("Invalid Credentials")

    }

    const jwtPayload = {
        id: user.id,
        name: user.name,
        email: user.email,
        is_active: user.is_active,
        role: user.role
    }
    //3. Generate token
    const accessToken = jwt.sign(jwtPayload, config.secret as string, { expiresIn: '1d' })

    return { accessToken };
}


export const authService = { loginUserIntoDB }
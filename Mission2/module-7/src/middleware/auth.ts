import { Router, type NextFunction, type Request, type Response } from "express";
import jwt, { type JwtPayload } from 'jsonwebtoken'
import config from "../config/index.js";
import { pool } from "../db/index.js";
import type { ROLES } from "../types/index.js";


const auth = (...roles: ROLES[]) => {

    // 1) Check if the token exist in headers
    // 2) verify the token
    // 3) Find the user into database
    // 4) If the user active
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = req.headers.authorization
            if (!token) {
                res.status(401).json({
                    succuess: false,
                    message: "Unauthorized access"
                })
            }

            const decoded = jwt.verify(token as string, config.secret as string) as JwtPayload
            const userData = await pool.query(`
            SELECT * FROM users
            WHERE email=$1
            `, [decoded.email])

            const user = userData.rows[0]

            if (userData.rows.length === 0) {
                res.status(404).json({
                    succuess: false,
                    message: "User not found"
                })
            }

            if (!user?.is_active) {
                res.status(403).json({
                    succuess: false,
                    message: "Forbidden - User not active"
                })
            }

            if (roles.length && !roles.includes(user.role)) {
                res.status(403).json({
                    succuess: false,
                    message: "Forbidden"
                })
            }

            req.user = decoded; // Sending the use decoded data in the request (Must create a namspace for it first)
            next()
        } catch (error) {
            next(error) // passing the error using next function
        }
    }
}

export default auth;
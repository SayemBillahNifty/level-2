import express, { type Application, type Request, type Response } from "express"
import config from "./config/index.js";
import { pool, initDB } from "./db/index.js";
import { userRoute } from "./modules/user/user.route.js";
import { profileRoute } from "./modules/profile/profile.route.js";
import { authRoute } from "./modules/auth/auth.route.js";
import logger from "./middleware/logger.js";
const app: Application = express()



// using Middleware JSON() that is parsing our raw body in json and puts inside req.body
app.use(express.json())
app.use(express.text()) // middleware for sending text in request bddy
app.use(express.urlencoded({ extended: true })) // middleware for sending encoded text in request bddy. by extended true, we tell it to decode nested objects as well.
app.use(logger)

app.use('/api/users', userRoute)
app.use('/api/profile', profileRoute)
app.use('/api/auth', authRoute)

export default app;
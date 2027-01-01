import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import taskRouter from './routes/task.routes.js'
import authRouter from './routes/auth.routes.js'
dotenv.config()
const app = express()
app.use(cors({
    origin: process.env.FRONTEND_URL || ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
}))
app.use(express.json())
app.use('/auth', authRouter)
app.use('/task', taskRouter)


export default app

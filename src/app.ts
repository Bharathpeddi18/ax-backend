import express, { Request, Response } from "express"
import cors from "cors"
import contentManagementRoutes from './modules/content-management/routes.ts'
import userRoutes from './modules/user-management/routes.ts'

const app = express()

app.use( cors({ origin: process.env.FRONTEND_URL, }))
app.use(express.json({ limit: '100mb' }))

app.get("/", (_req: Request, res: Response) => { res.json({ success: true, message: "AX Backend REST API is running"})})

app.use('/api/content-management', contentManagementRoutes)
app.use('/api/auth', userRoutes)


export default app;

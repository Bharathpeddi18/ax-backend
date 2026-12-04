import express, { Request, Response } from "express"
import cors from "cors"
import routerUser from "./modules/user-management/user/routes.ts"
import routerAuth from "./auth/routes.ts"
import routerContentManagement from "./modules/content-management/routes.ts"
import { authenticate } from "./auth/middleware.ts"

const app = express()

app.use( cors({ origin: process.env.FRONTEND_URL, }))
app.use(express.json({ limit: '100mb' }))

app.get("/", (_req: Request, res: Response) => { res.json({ success: true, message: "AX Backend REST API is running"})})

app.use('/api/content-management',authenticate, routerContentManagement)
app.use('/api/user', authenticate, routerUser)
app.use('/api/auth', routerAuth)


export default app;

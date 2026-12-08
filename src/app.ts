import express, { Request, Response } from "express"
import cors from "cors"
import routerUser from "./modules/user-management/user/routes.ts"
import routerAuth from "./auth/routes.ts"
import routerContentManagement from "./modules/content-management/routes.ts"
import { authenticate } from "./middlewares/authenticate.ts"
import cookieParser from "cookie-parser"
import routerAI from "./services/ai/routes.ts"

const app = express()

app.use( cors({ 
    origin: process.env.FRONTEND_URL,
    credentials: true
}))
app.use(express.json({ limit: '100mb' }))
app.use(cookieParser());


app.get("/", (_req: Request, res: Response) => { res.json({ success: true, message: "AX Backend REST API is running"})})

app.use('/api/auth', routerAuth)
app.use('/api/user',authenticate, routerUser)
app.use('/api/ai', routerAI)
app.use('/api/content-management',authenticate, routerContentManagement)




export default app;

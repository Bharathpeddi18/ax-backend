import express, { Request, Response } from "express"
import cors from "cors"
import rUser from "./modules/user-management/users/routes.ts"
import rGroups from "./modules/user-management/groups/routes.ts"
import rAuth from "./modules/auth/routes.ts"
import rContentManagement from "./modules/content-management/routes.ts"
import cookieParser from "cookie-parser"
import rAI from "./modules/ai/routes.ts"
import { authentication } from "./middlewares/authentication.ts"
import { API_KEYS } from "./contants/keys-api.ts"
import rBlob from "./modules/blob/routes.ts"
import rPermissions from "./modules/user-management/permissions/routes.ts"

const app = express()

app.use(cors({
    origin: [
        process.env.FRONTEND_URL!,
        "https://localhost",    // Android Capacitor
        "capacitor://localhost" // iOS Capacitor
    ],
    credentials: true
}))
app.use(express.json({ limit: '100mb' }))
app.use(cookieParser());


app.get("/", (_: Request, res: Response) => { res.json({ status: 200, success: true, message: "AX Backend REST API is running" }) })


app.use('/api/auth', rAuth)


app.use('/api/user', authentication, rUser)


app.use(`/api/${API_KEYS.GROUP.TITLE}`, authentication, rGroups)

app.use(`/api/${API_KEYS.PERMISSION.TITLE}`, authentication, rPermissions)

app.use(`/api/${API_KEYS.BLOB.TITLE}`, authentication, rBlob)


app.use(`/api/${API_KEYS.CONTENT_MANAGEMENT.TITLE}`, authentication, rContentManagement)


app.use('/api/ai', authentication, rAI)


export default app;

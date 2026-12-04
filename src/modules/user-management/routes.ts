import { Router } from "express"
import userRouter from "./users/routes.ts"

const router = Router()

router.use('/user', userRouter)

export default router
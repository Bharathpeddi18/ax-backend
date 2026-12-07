import { Router } from "express";
import * as loginController from './controller.ts'
import { rateLimiterUserLogin } from "../middlewares/ratelimiter.ts";

const routerAuth = Router()

routerAuth.post('/login', rateLimiterUserLogin, loginController.userLogin)
routerAuth.get('/logout', loginController.userLogOut)
routerAuth.post('/token-access-regenerate', loginController.regenerateTokenAccess)

export default routerAuth
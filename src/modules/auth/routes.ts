import { Router } from "express";
import * as authController from './controller.ts'
import { rateLimiterUserLogin } from "../../middlewares/ratelimiter.ts";

const rAuth = Router()

rAuth.post('/login', rateLimiterUserLogin, authController.cUserLogin)
rAuth.get('/me', authController.cUserMe)
rAuth.get('/logout', authController.cUserLogOut)
rAuth.post('/token-access-regenerate', authController.cRegenerateTokenAccess)

export default rAuth
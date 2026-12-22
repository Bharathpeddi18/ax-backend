import { Router } from "express";
import { rateLimiterUserLogin } from "../../middlewares/ratelimiter.ts";
import { cRegenerateTokenAccess, cUserLogin, cUserLogOut, cUserMe } from "./controller.ts";

const rAuth = Router()

rAuth.post('/login', rateLimiterUserLogin, cUserLogin)
rAuth.get('/me', cUserMe)
rAuth.post('/logout', cUserLogOut)
rAuth.post('/token-access-regenerate', cRegenerateTokenAccess)

export default rAuth
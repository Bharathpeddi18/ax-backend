import rateLimit from "express-rate-limit"
import { success } from "zod"

export const rateLimiterUserLogin = rateLimit({
    windowMs: 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many login attempts. Please try again later.'
    }
})
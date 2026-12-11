import z from 'zod'

export const S_Login = z.object({
    mobile_number: z.string().trim().regex(/^[6-9]\d{9}$/),
    password: z.string().trim().min(8).max(128)
})
import z, { email } from 'zod'

export const schemaLogin = z.object({
    mobile_number: z.string().trim().regex(/^[6-9]\d{9}$/),
    password: z.string().trim().min(8).max(128)
})
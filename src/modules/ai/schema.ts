import { z } from 'zod'

export const S_AI = z.object({
    question: z.string().trim().min(1).max(2000) 
})
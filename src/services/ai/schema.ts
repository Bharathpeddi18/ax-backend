import { z } from 'zod'

export const schemaAI = z.object({
    question: z.string().trim().min(1).max(2000) 
})
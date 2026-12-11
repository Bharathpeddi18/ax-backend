import { Request, Response } from "express"
import { S_AI } from "./schema.ts"
import * as aiService from "./service.ts"



export const cAI = async (req: Request, res: Response) => {
    try{
        const validatedSchema = S_AI.safeParse(req.body)

        if(!validatedSchema.success){
            return res.status(400).json({
                success: false,
                message: `Invalid AI request: ${validatedSchema.error.issues.map(error =>`${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const resultSAI = await aiService.sAI(validatedSchema.data)

        return res.status(resultSAI.status).json({
            success: resultSAI.success,
            message: resultSAI.message,
            data: resultSAI?.data
        })
    }
    catch(error:any){
        return res.status(500).json({
            success: false,
            message: 'Failed to respond by AI'
        })
    }
}
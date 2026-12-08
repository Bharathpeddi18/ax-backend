import { NextFunction, Request, Response } from "express"
import { schemaAI } from "./schema.ts"
import * as serviceAI from "./service.ts"



export const controllerAI = async (req: Request, res: Response) => {
    try{
        const validatedSchema = schemaAI.safeParse(req.body)

        if(!validatedSchema.success){
            return res.status(400).json({
                success: false,
                message: `Invalid AI request: ${validatedSchema.error.issues.map(error =>`${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const serviceResponse = await serviceAI.serviceAI(validatedSchema.data)

        return res.status(201).json({
            success: true,
            message: 'AI responded successfully',
            data: serviceResponse
        })
    }
    catch(error:any){
        return res.status(400).json({
            success: false,
            message: 'Failed to respond by AI'
        })
    }
}
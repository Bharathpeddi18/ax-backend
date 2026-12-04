import { Request, Response } from "express"
import { schemaLogin } from "./schema.ts"
import * as authService from './service.ts'
import { success } from "zod"
import { generateAccessToken } from "../helpers/token.ts"

export const loginUser = async (req: Request, res: Response) => {
    try{
        const validatedData = schemaLogin.safeParse(req.body)

        if(!validatedData.success){
            res.status(400).json({
                success: false,
                message: `Invalid Login Data: ${validatedData.error.issues.map(error =>`${error.path}: ${error.message}`).join(',')}`,
            })
            return
        }

        const user = await authService.loginUser(validatedData.data)

        if(!user){
            res.status(400).json({
                success:false,
                message: 'Invalid Credentials'
            })
            return
        }

        const jwtAccessToken = generateAccessToken(user.id);

        res.status(200).json({
            success: true,
            message: 'Login Successful',
            data: {
                user, jwtAccessToken
            }
        })
    }
    catch(error: any){
        res.status(500).json({
            success: false,
            message: 'Unable to login'
        })
    }
}
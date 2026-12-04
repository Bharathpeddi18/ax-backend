import { Request, Response, NextFunction } from "express"
import { verifyAccessToken } from "../helpers/token.ts"

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const authToken = req.headers.authorization

    if (!authToken?.startsWith("Bearer ")) {
        res.status(401).json({
            success: false,
            message: "Access token is required"
        })
        return
    }

    const token = authToken.split(' ')[1]

    try{
        verifyAccessToken(token)
    }
    catch(error:any){
        res.status(401).json({
            success: false,
            message: 'Invalid or Expired Token'
        })
        return
    }

    next()
}
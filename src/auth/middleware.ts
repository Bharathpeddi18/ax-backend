import { Request, Response, NextFunction } from "express"
import { verifyTokenAccess } from "../helpers/token.ts"

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    
    const token = req.cookies?.token_access;
    try{
        verifyTokenAccess(token)
    }
    catch(error:any){
        return res.status(401).json({
            success: false,
            message: 'Invalid or Expired Token'
        })
    }

    next()
}
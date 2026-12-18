import { Request, Response, NextFunction } from "express"
import { verifyTokenAccess } from "../helpers/token.ts"
import { JwtPayload } from "jsonwebtoken";
declare module "express-serve-static-core" {
    interface Request {
        auth?: JwtPayload
    }
}

export const authentication = (req: Request, res: Response, next: NextFunction) => {
    
    const token = req.cookies?.token_access;
    try{
        const payload = verifyTokenAccess(token)
        
        if (typeof payload === "string" || typeof payload.sub !== "string" || !payload.sub) {
            throw new Error
        }

        req.auth = payload
        
    }
    catch(error:any){
        return res.status(401).json({
            success: false,
            message: 'Invalid or Expired Token'
        })
    }

    next()
}
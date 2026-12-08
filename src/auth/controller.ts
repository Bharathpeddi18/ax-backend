import { Request, Response } from "express"
import { schemaLogin } from "./schema.ts"
import * as authService from './service.ts'


export const userLogin = async (req: Request, res: Response) => {
    try{
        const validatedSchema = schemaLogin.safeParse(req.body)

        if(!validatedSchema.success){
            return res.status(400).json({
                success: false,
                message: `Invalid Login Data: ${validatedSchema.error.issues.map(error =>`${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const user = await authService.userLogin(validatedSchema.data)

        if(!user){
            return res.status(400).json({
                success:false,
                message: 'Invalid Credentials'
            })
        }

        const {tokenAccess, tokenRefresh, user: userDetails} = user

        res.cookie('token_access', tokenAccess, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 15 * 60 * 1000,
            path: '/api'
        })

        res.cookie('token_refresh', tokenRefresh, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: '/api/auth'
        })

        return res.status(200).json({
            success: true,
            message: 'Login Successful',
            data: userDetails
        })
    }
    catch(error: any){
        return res.status(500).json({
            success: false,
            message: 'Unable to login'
        })
    }
}

export const userLogOut = async (req: Request, res: Response) => {
    try{
        const tokenRefreshCookie = req.cookies.token_refresh
        
        if(tokenRefreshCookie){
            await authService.revokeTokenRefresh(tokenRefreshCookie)
        }

        res.clearCookie('token_access', {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            path: '/api'
        })
        
        res.clearCookie('token_refresh', {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            path: '/api/auth'
        })

        return res.status(200).json({
            success: true,
            message: "Logout Successful"
        });
    }
    catch(error: any){
        return res.status(401).json({
            success: false,
            message: 'Failed to Logout'
        });
    }
}

export const regenerateTokenAccess = async (req: Request, res: Response) => {
    try {
        const token = req.cookies?.token_refresh;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Refresh Token is missing. Please Login again'
            });
        }

        const regeneratedTokenAccess = await authService.regenerateTokenAccess(token);

        if (!regeneratedTokenAccess) {
            return res.status(401).json({
                success: false,
                message: 'Session expired. Please Login again'
            });
        }

        res.cookie("token_access", regeneratedTokenAccess, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 15 * 60 * 1000,
            path: "/api"
        });

        return res.status(200).json({
            success: true,
            message: "Access Token refreshed successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to Refresh Token'
        });
    }
};
import { Request, Response } from "express"
import { S_Login } from "./schema.ts"
import { generateTokenAccess, hashTokenRefresh } from "../../helpers/token.ts"
import { sGetUserIdByValidRefreshToken, sRegenerateTokenAccess, sRevokeTokenRefresh, sUserLogin } from "./service.ts"
import { sGetUser } from "../user-management/user/service.ts"

// region cUserLogin
export const cUserLogin = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Login.safeParse(req.body)

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Login Data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const resultSUserLogin = await sUserLogin(validatedSchema.data)

        if (!resultSUserLogin.success) {
            return res.status(resultSUserLogin.status).json({
                success: resultSUserLogin.success,
                message: resultSUserLogin.message,
                data: resultSUserLogin?.data
            })
        }

        res.cookie('token_access', resultSUserLogin.tokenAccess, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 15 * 60 * 1000,
            path: '/api'
        })

        res.cookie('token_refresh', resultSUserLogin.tokenRefresh, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: '/api/auth'
        })

        return res.status(resultSUserLogin.status).json({
            success: resultSUserLogin.success,
            message: resultSUserLogin.message,
            data: resultSUserLogin?.data
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: 'Unable to login'
        })
    }
}

// region cUserLogout
export const cUserLogOut = async (req: Request, res: Response) => {
    try {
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

        const tokenRefreshCookie = req.cookies?.token_refresh
        if (tokenRefreshCookie) {
            await sRevokeTokenRefresh(tokenRefreshCookie)
        }

        return res.status(200).json({
            success: true,
            message: "Logout Successful"
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: 'Failed to Logout'
        });
    }
}

// region cRegenerateTokenAccess
export const cRegenerateTokenAccess = async (req: Request, res: Response) => {
    try {
        const token = req.cookies?.token_refresh;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Refresh Token is missing. Please Login again'
            });
        }

        const resultSRegeneratedTokenAccess = await sRegenerateTokenAccess(token);

        if (!resultSRegeneratedTokenAccess.success) {
            return res.status(resultSRegeneratedTokenAccess.status).json({
                success: resultSRegeneratedTokenAccess.success,
                message: resultSRegeneratedTokenAccess.message,
                data: resultSRegeneratedTokenAccess?.data
            });
        }

        res.cookie("token_access", resultSRegeneratedTokenAccess.data, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 15 * 60 * 1000,
            path: "/api"
        });

        return res.status(resultSRegeneratedTokenAccess.status).json({
            success: resultSRegeneratedTokenAccess.success,
            message: resultSRegeneratedTokenAccess.message,
            // data: resultSRegeneratedTokenAccess?.data
            // Dont expose ACCESS TOKEN to Client
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to Refresh Token'
        });
    }
};

// region cUserMe
export const cUserMe = async (req: Request, res: Response) => {

    const token = req.cookies?.token_refresh;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Refresh Token is missing. Please Login again'
        });
    }
    const hashedTokenRefresh = hashTokenRefresh(token)

    try {
        const resultSGetUserIdByValidRefreshToken = await sGetUserIdByValidRefreshToken(hashedTokenRefresh)

        if (!resultSGetUserIdByValidRefreshToken.success) {
            return res.status(resultSGetUserIdByValidRefreshToken.status).json({
                success: resultSGetUserIdByValidRefreshToken.success,
                message: resultSGetUserIdByValidRefreshToken.message,
                data: resultSGetUserIdByValidRefreshToken?.data
            })
        }

        const resultSGetUser = await sGetUser(resultSGetUserIdByValidRefreshToken.data!)

        if (!resultSGetUser.success || resultSGetUser.data?.is_archived || !resultSGetUser.data?.is_active) {
            return res.status(422).json({
                success: false,
                message: 'No Valid User found'
            })
        }

        const meTokenAccess = generateTokenAccess(resultSGetUser.data.id)
        res.cookie("token_access", meTokenAccess, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 15 * 60 * 1000,
            path: "/api"
        });
        
        return res.status(resultSGetUser.status).json({
            success: resultSGetUser.success,
            message: resultSGetUser.message,
            data: resultSGetUser?.data
        })
    }
    catch (error: any) {
        return res.status(401).json({
            success: false,
            message: 'Authentication Failed, Please Login again.'
        })
    }
}
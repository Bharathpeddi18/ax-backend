import prisma from "../../config/prisma.ts";
import { I_Login } from "./types.ts";
import { verifyPassword } from "../../helpers/password.ts";
import { generateTokenAccess, generateTokenRefresh, hashTokenRefresh } from "../../helpers/token.ts"

// region sUserLogin
export const sUserLogin = async (data: I_Login) => {
    const dbResponse = await prisma.table_users.findUnique({
        where: {
            mobile_number: data.mobile_number
        }
    })

    if (!dbResponse || dbResponse.is_archived || !dbResponse.is_active) {
        return {
            status: 422,
            success: false,
            message: 'No Valid user found'
        }
    }

    const isPasswordValid = await verifyPassword(dbResponse.password_hash, data.password)

    if (!isPasswordValid) {
        return {
            status: 400,
            success: false,
            message: 'Password was incorrect'
        }
    }

    const tokenAccess = generateTokenAccess(dbResponse.id)

    const tokenRefresh = generateTokenRefresh()

    const tokenRefreshHash = hashTokenRefresh(tokenRefresh)

    const expiryDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

    await sCreateRefreshToken(dbResponse.id, tokenRefreshHash, expiryDate)

    const { password_hash, ...userDetails } = dbResponse

    return {
        status: 200,
        success: true,
        message: 'Successfully logged in User',
        data: userDetails,
        tokenAccess,
        tokenRefresh
    }
}

// region sGetUserIdByValidRefreshToken
export const sGetUserIdByValidRefreshToken = async (hashedTokenRefresh: string) => {
    const dbResponse = await prisma.table_refresh_tokens.findUnique({
        where: {
            token_hash: hashedTokenRefresh
        },
        select: {
            user_id: true,
            is_revoked: true,
            expiry_date: true
        }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'No Refresh token found.'
        }
    }

    if (dbResponse.is_revoked || !dbResponse.user_id || dbResponse.expiry_date <= new Date()) {
        return {
            status: 422,
            success: false,
            message: 'Invalid Refresh token.',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Refresh Token',
        data: dbResponse.user_id
    }
}

// region sCreateRefreshToken
export const sCreateRefreshToken = async (userId: string, tokenHash: string, expiryDate: Date) => {

    const dbResponse = await prisma.table_refresh_tokens.create({
        data: {
            user_id: userId,
            token_hash: tokenHash,
            expiry_date: expiryDate,
            is_revoked: false,
            created_at: new Date(),
            created_by: userId,
            revoked_at: null
        }
    });

    return {
        status: 201,
        success: true,
        message: 'Successfully created Refresh Token',
        data: dbResponse
    }
};

// region sRegenerateTokenAccess
export const sRegenerateTokenAccess = async (token: string) => {

    const tokenHash = hashTokenRefresh(token);

    const dbResponse = await prisma.table_refresh_tokens.findUnique({
        where: {
            token_hash: tokenHash
        },
        include: {
            user: true
        }
    });

    if (!dbResponse || dbResponse.is_revoked || dbResponse.expiry_date <= new Date()) {
        return {
            status: 422,
            success: false,
            message: 'No Valid Refresh Token found. Please login again'
        }
    }

    if (!dbResponse.user.is_active || dbResponse.user.is_archived) {
        return {
            status: 422,
            success: false,
            message: 'No Valid User found for related Refresh Token. Please login again'
        }
    }

    const tokenAccess = generateTokenAccess(dbResponse.user_id);

    return {
        status: 200,
        success: true,
        message: 'Successfully generated Access Token',
        data: tokenAccess
    }
}

// region sRevokeTokenRefresh
export const sRevokeTokenRefresh = async (token: string) => {
    const hashedTokenRefresh = hashTokenRefresh(token)

    await prisma.table_refresh_tokens.updateMany({
        where: {
            token_hash: hashedTokenRefresh,
        },
        data: {
            is_revoked: true,
            revoked_at: new Date()
        }
    })

    return {
        status: 200,
        success: true,
        message: 'Successfully revoked refresh token.'
    }

}
import prisma from "../config/prisma.ts";
import { I_Login } from "./types.ts";
import { verifyPassword } from "../helpers/password.ts";
import { generateTokenAccess, generateTokenRefresh, hashTokenRefresh } from "../helpers/token.ts"


export const userLogin = async (data: I_Login) => {
    const user = await prisma.table_users.findUnique({
        where: {
            mobile_number: data.mobile_number
        }
    })

    if(!user || user.is_archived || !user.is_active){
        return null
    }

    const password = await verifyPassword(user.password_hash, data.password)

    if(!password){
        return null
    }

    const tokenAccess = generateTokenAccess(user.id)

    const tokenRefresh = await generateTokenRefresh()

    const tokenRefreshHash = await hashTokenRefresh(tokenRefresh)

    const expiryDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

    await createRefreshToken( user.id, tokenRefreshHash, expiryDate )

    const {password_hash ,...userDetails} = user

    return {
        user: userDetails,
        tokenAccess,
        tokenRefresh
    }
}

export const createRefreshToken = async ( userId: string, tokenHash: string, expiryDate: Date ) => {
    
    const tokenRefresh = await prisma.table_refresh_tokens.create({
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

    return tokenRefresh
};

export const regenerateTokenAccess = async (token: string) => {

    const tokenHash = await hashTokenRefresh(token);

    const refreshToken = await prisma.table_refresh_tokens.findUnique({
        where: {
            token_hash: tokenHash
        },
        include: {
            user: true
        }
    });

    if (!refreshToken || refreshToken.is_revoked || refreshToken.expiry_date <= new Date()) {
        return null;
    }

    if (!refreshToken.user.is_active || refreshToken.user.is_archived) {
        return null;
    }

    const tokenAccess = generateTokenAccess(refreshToken.user_id);
    
    return tokenAccess
}

export const revokeTokenRefresh = async (token: string) => {
    const hashedTokenRefresh = hashTokenRefresh(token)

    const dbData = await prisma.table_refresh_tokens.update({
        where: {
            token_hash: hashedTokenRefresh,
        },
        data: {
            is_revoked: true,
            revoked_at: new Date()
        }
    })

}
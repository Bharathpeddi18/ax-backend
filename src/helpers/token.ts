import jwt, { SignOptions } from 'jsonwebtoken'
import crypto from 'node:crypto';
import z from 'zod';

const JWT_ACCESS_SECRET_DATA = process.env.JWT_ACCESS_SECRET
const JWT_ACCESS_EXPIRY_DATA = process.env.JWT_ACCESS_EXPIRY

// region generateTokenRefresh
export const generateTokenRefresh = () => {
    return crypto.randomBytes(32).toString('hex')
}

// region hashTokenRefresh
export const hashTokenRefresh = (token: string) => {
    return crypto.createHash('sha256').update(token).digest('hex')
}

// region verifyTokenAccess
export const verifyTokenAccess = (token: string) => {
    if (!JWT_ACCESS_SECRET_DATA) {
        throw new Error('JWT_ACCESS_SECRET is not configured');
    }

    return jwt.verify(token, JWT_ACCESS_SECRET_DATA, {
        algorithms: ['HS256']
    });
};

// region getUserIdFromTokenAccess
export const getUserIdFromTokenAccess = (tokenAccess:string) => {
    const userId = verifyTokenAccess(tokenAccess).sub as string
    if(!z.uuid().safeParse(userId).success){
        return null
    }
    return userId
}

// region generateTokenAccess
export const generateTokenAccess = (userId:string) => {

    if (!JWT_ACCESS_SECRET_DATA || !JWT_ACCESS_EXPIRY_DATA) {
        throw new Error('JWT_ACCESS_SECRET is not configured');
    }

    const generatedToken = jwt.sign(
        {
            sub: userId
        },
        JWT_ACCESS_SECRET_DATA,
        {
            algorithm: 'HS256',
            expiresIn: (JWT_ACCESS_EXPIRY_DATA) as SignOptions['expiresIn']
        }
    )

    return generatedToken
}
import jwt, { SignOptions } from 'jsonwebtoken'

const JWT_ACCESS_SECRET_DATA = process.env.JWT_ACCESS_SECRET
const JWT_ACCESS_EXPIRY_DATA = process.env.JWT_ACCESS_EXPIRY


export const generateAccessToken = (userId:string) => {

    if (!JWT_ACCESS_SECRET_DATA || !JWT_ACCESS_EXPIRY_DATA) {
        throw new Error("JWT_ACCESS_SECRET is not configured");
    }

    const generatedToken = jwt.sign(
        {
            sub: userId
        },
        JWT_ACCESS_SECRET_DATA,
        {
            algorithm: 'HS256',
            expiresIn: (process.env.JWT_ACCESS_EXPIRY) as SignOptions["expiresIn"]
        }
    )

    return generatedToken
}

export const verifyAccessToken = (token: string) => {
    if (!JWT_ACCESS_SECRET_DATA || !JWT_ACCESS_EXPIRY_DATA) {
        throw new Error("JWT_ACCESS_SECRET is not configured");
    }

    return jwt.verify(token, JWT_ACCESS_SECRET_DATA, {
        algorithms: ["HS256"]
    });
};
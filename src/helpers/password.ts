import argon2 from 'argon2'

export const createPassword = async (password:string) => {
    const passwordHash = await argon2.hash(password, {
        type: argon2.argon2id
    })
    return passwordHash
}

export const verifyPassword = async (passwordHash:string, password:string) => {
    const verification = await argon2.verify(passwordHash, password)
    return verification
}
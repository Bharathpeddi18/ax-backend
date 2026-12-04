import prisma from "../../../config/prisma.ts";
import { createPassword } from "../../../helpers/password.ts";
import { T_UserCreate, T_UserUpdate } from "./types.ts";

export const createUser = async (data: T_UserCreate, currentUserId: string) => {
    const {password ,...userData} = data

    const passwordHash = await createPassword(password)

    const dbObject = {
        ...userData,
        password_hash: passwordHash,
        created_at: new Date(),
        created_by: currentUserId,
        modified_at: new Date(),
        modified_by: currentUserId
    }

    const dbResponse = await prisma.table_users.create({
        data: dbObject,
        omit: {
            password_hash: true
        }
    })

    return dbResponse
}

export const updateUser = async (data:T_UserUpdate, userId:string, currentUserId: string) => {
    const {password ,...userData} = data
    
    if(userId!==currentUserId && password){
        throw new Error("Password Can't be updated by another user")
    }

    const dbObject = {
        ...userData,
        ...(password && {password_hash: await createPassword(password)}),
        modified_at: new Date(),
        modified_by: currentUserId
    }

    const dbResponse = await prisma.table_users.update({
        data: dbObject,
        where: {
            id: userId
        },
        omit: {
            password_hash: true
        }
    })

    return dbResponse
}

export const archiveUser = async (userId:string, currentUserId: string) => {

    const dbObject = {
        is_archived: true,
        is_active: false,
        modified_at: new Date(),
        modified_by: currentUserId,
    }

    const dbResponse = await prisma.table_users.update({
        data: {
            ...dbObject
        },
        where: {
            id: userId
        },
        omit: {
            password_hash: true
        }
    })

    return dbResponse
}

export const getUser = async (userId: string) => {
    const dbResponse = await prisma.table_users.findUnique({
        where: {
            id: userId
        },
        omit: {
            password_hash: true
        }
    })

    return dbResponse
}

export const getAllUsers = async () => {
    const dbResponse = await prisma.table_users.findMany({
        orderBy:{
            modified_at: 'desc'
        },
        omit: {
            password_hash: true
        }
    })

    return dbResponse
}
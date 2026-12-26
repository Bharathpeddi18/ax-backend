import prisma from "../../../config/prisma.ts";
import { createPassword } from "../../../helpers/password.ts";
import { T_UserCreate, T_UserUpdate } from "./types.ts";

// region sCreateUser
export const sCreateUser = async (data: T_UserCreate, currentUserId: string) => {
    const {password ,...userData} = data

    const passwordHash = await createPassword(password)

    const dbObject = {
        ...userData,
        password_hash: passwordHash,

        created_by: currentUserId,
        created_at: new Date(),
        modified_by: currentUserId,
        modified_at: new Date(),
    }

    const dbResponse = await prisma.table_users.create({
        data: dbObject,
        omit: {
            password_hash: true
        }
    })

    return {
        status: 201,
        success: true,
        message: 'Successfully created User',
        data: dbResponse
    }
}

// region sUpdateUser
export const sUpdateUser = async (data:T_UserUpdate, userId:string, currentUserId: string) => {
    const {password ,...userData} = data
    
    if(userId!==currentUserId && password){
        return {
            status: 403,
            success: false,
            message: "Password can't be updated by another user"
        }
    }

    const dbObject = {
        ...userData,
        ...(password && {password_hash: await createPassword(password)}),

        modified_by: currentUserId,
        modified_at: new Date(),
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

    if(!dbResponse){
        return {
            status: 404,
            success: false,
            message: 'Failed to update User',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully updated User',
        data: dbResponse
    }
}

// region sArchiveUser
export const sArchiveUser = async (userId:string, currentUserId: string) => {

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

    if(!dbResponse){
        return {
            status: 404,
            success: false,
            message: 'Failed to archive User',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully archived User',
        data: dbResponse
    }
}

// region sGetUser
export const sGetUser = async (userId: string) => {
    const dbResponse = await prisma.table_users.findUnique({
        where: {
            id: userId
        },
        select: {
            id: true,
            first_name: true,
            last_name: true,
            gender: true,
            email: true,
            mobile_number: true,
            photo_url: true,
            is_active: true,
            is_archived: true,
            designation: true,

            group: {
                select: {
                    id: true,
                    title: true,
                    group_permissions: {
                        select: {
                            permission: {
                                select: {
                                    title: true
                                }
                            }
                        }
                    }
                }
            }
        },
    })

    if(!dbResponse){
        return {
            status: 404,
            success: false,
            message: 'Failed to retrieve User',
        }
    }

    const { group, ...user } = dbResponse
    const { group_permissions, ...groupDetails } = group

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved User',
        data: {
            ...user,
            group: groupDetails,
            permissions: group_permissions.map(
                item => item.permission.title
            )
        }
    }
}

// region sGetUserAll
export const sGetUserAll = async () => {
    const dbResponse = await prisma.table_users.findMany({
        select: {
            id: true,
            first_name: true,
            last_name: true,
            gender: true,
            email: true,
            mobile_number: true,
            photo_url: true,
            is_active: true,
            is_archived: true,
            designation: true,

            group: {
                select: {
                    id: true,
                    title: true,
                    group_permissions: {
                        select: {
                            permission: {
                                select: {
                                    title: true
                                }
                            }
                        }
                    }
                }
            }
        },
        orderBy:{
            modified_at: 'desc'
        }
    })

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Users',
        data: dbResponse
    }
}

export const sSearchUser = async (search:string, limit: number) => {
    
    const dbResponse = await prisma.table_users.findMany({
        select: {
            id: true,
            first_name: true,
            last_name: true,
            gender: true,
            email: true,
            mobile_number: true,
            photo_url: true,
            is_active: true,
            is_archived: true,
            designation: true,
        },
        where: {
            is_active: true,
            is_archived: false,
            OR: [
                {first_name: {contains: search, mode: 'insensitive'}},
                {last_name: {contains: search, mode: 'insensitive'}},
            ]
        },
        take: limit
    })

    return {
        status: 200,
        success: true,
        message: 'Successfully retrived Users',
        data: dbResponse
    }
}
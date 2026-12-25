import { Request, Response } from "express";
import { S_UserCreate, S_UserSearch, S_UserUpdate } from "./schema.ts"
import { getUserIdFromTokenAccess } from "../../../helpers/token.ts";
import { sCreateUser, sUpdateUser, sArchiveUser, sGetUser, sGetUserAll, sSearchUser } from "./service.ts";
import { success } from "zod";

// region cCreateUser
export const cCreateUser = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_UserCreate.safeParse(req.body)

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: 'Invalid User data',
                errors: validatedSchema.error.issues.map(issue => ({ "field": issue.path.join('.'), "message": issue.message }))
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSCreateUser = await sCreateUser(validatedSchema.data, currentUserId)

        return res.status(resultSCreateUser.status).json({
            success: resultSCreateUser.success,
            message: resultSCreateUser.message,
            data: resultSCreateUser?.data
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to create User: ${error}`,
        })
    }
}

// region cUpdateUser
export const cUpdateUser = async (req: Request, res: Response) => {    
    try {
        const validatedSchema = S_UserUpdate.safeParse(req.body)

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: 'Invalid User data',
                errors: validatedSchema.error.issues.map(issue => ({ "field": issue.path.join('.'), "message": issue.message }))
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSUpdateUser = await sUpdateUser(validatedSchema.data, String(req.params.id), currentUserId)

        return res.status(resultSUpdateUser.status).json({
            success: resultSUpdateUser.success,
            message: resultSUpdateUser.message,
            data: resultSUpdateUser?.data
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to update User: ${error}`,
        })
    }
}

// region cArchiveUser
export const cArchiveUser = async (req: Request, res: Response) => {
    try {
        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSArchiveUser = await sArchiveUser(String(req.params.id), currentUserId)
        return res.status(resultSArchiveUser.status).json({
            success: resultSArchiveUser.success,
            message: resultSArchiveUser.message,
            data: resultSArchiveUser?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to archive User: ${error}`
        })
    }
};

// region cGetUser
export const cGetUser = async (req: Request, res: Response) => {
    try {
        const resultSGetUser = await sGetUser(String(req.params.id))

        return res.status(resultSGetUser.status).json({
            success: resultSGetUser.success,
            message: resultSGetUser.message,
            data: resultSGetUser?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve User: ${error}`
        })
    }
};

// region cGetUserAll
export const cGetUserAll = async (req: Request, res: Response) => {
    try {
        const resultSGetUserAll = await sGetUserAll()

        return res.status(resultSGetUserAll.status).json({
            success: resultSGetUserAll.success,
            message: resultSGetUserAll.message,
            data: resultSGetUserAll?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Users: ${error}`
        })
    }
}

// region SearchUser
export const cSearchUser = async (req: Request, res: Response) => {

    try{

        const validatedSchema = S_UserSearch.safeParse(req.query)
        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: 'Invalid User data',
                errors: validatedSchema.error.issues.map(issue => ({ "field": issue.path.join('.'), "message": issue.message }))
            })
        }

        const resultSSearchUser = await sSearchUser(validatedSchema.data.search, validatedSchema.data.limit)

        return res.status(resultSSearchUser.status).json({
            success: resultSSearchUser.success,
            message: resultSSearchUser.message,
            data: resultSSearchUser?.data,
        })

        
    }
    catch(error: any){
        return res.status(500).json({
            success: false,
            message: `Failed to search user: ${error}`
        })
    }
}
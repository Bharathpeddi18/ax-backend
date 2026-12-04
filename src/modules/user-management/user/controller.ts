import { Request, Response } from "express";
import { schemaUserCreate, schemaUserUpdate } from "./schema.ts"
import * as userService from "./service.ts"

// region create
export const createUser = async (req: Request, res: Response) => {
    try{
        const validatedData = schemaUserCreate.safeParse(req.body?.userData)

        if(!validatedData.success){
            res.status(400).json({
                success: false,
                message: `Invalid User data: ${validatedData.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`
            })
            return
        }

        if(!req.body.currentUserId){
            res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${req.body.currentUserId}`
            })
            return
        }

        const user = await userService.createUser(validatedData.data, req.body.currentUserId)

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: user
        })
        return
    }
    catch(error: any){
        res.status(500).json({
            success: false,
            message: `Failed to create User: ${error}`,
        })
    }
}

// region update
export const updateUser = async (req: Request, res: Response) => {
    try{
        const validatedData = schemaUserUpdate.safeParse(req.body?.userData)

        if(!validatedData.success){
            res.status(400).json({
                success: false,
                message: `Invalid User data: ${validatedData.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`
            })
            return
        }

        if(!req.body.currentUserId){
            res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${req.body.currentUserId}`
            })
            return
        }

        const user = await userService.updateUser(validatedData.data, String(req.params.id), req.body.currentUserId)

        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: user
        })
        return
    }
    catch(error: any){
        res.status(500).json({
            success: false,
            message: `Failed to updare User: ${error}`,
        })
    }
}

// region archive
export const archiveUser = async (req: Request, res: Response) => {
    try {
        const user = await userService.archiveUser(String(req.params.id),req.body?.currentUserId)

        if (!user) {
            res.status(404).json({
                success: false,
                message: "User not found",
            })
            return
        }

        res.status(200).json({
            success: true,
            message: "User archived successfully",
            data: user,
        })
        return
    }
    catch(error: any) {
        res.status(500).json({
            success: false,
            message: `Failed to archive User: ${error}`
        })
    }
};

// region getOne
export const getUser = async (req: Request, res: Response) => {
    try {
        const user = await userService.getUser(String(req.params.id))

        if (!user) {
            res.status(404).json({
                success: false,
                message: "User not found",
            })
            return
        }

        res.status(200).json({
            success: true,
            message: "User retrieved successfully",
            data: user,
        })
        return
    }
    catch(error: any) {
        res.status(500).json({
            success: false,
            message: `Failed to retrieve User: ${error}`
        })
    }
};

// region getAll
export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await userService.getAllUsers()

        res.status(200).json({
            success: true,
            message: "Users retrieved successfully",
            data: users,
        })
        return
    }
    catch(error: any){
        res.status(500).json({
            success: false,
            message: `Failed to retrieve Users: ${error}`
        })
    }
}

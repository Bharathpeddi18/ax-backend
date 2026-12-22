import { Request, Response } from "express";
import { S_POC_Create, S_POC_Update } from "./schema.ts";
import { getUserIdFromTokenAccess } from "../../../helpers/token.ts";
import { sCreatePOC, sUpdatePOC, sDeletePOC, sGetPOCOne, sGetPOCAll } from "./service.ts";


// region cCreatePOC
export const cCreatePOC = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_POC_Create.safeParse(req.body)
        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Points of Contact data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSCreatePOC = await sCreatePOC(validatedSchema.data, currentUserId)

        return res.status(resultSCreatePOC.status).json({
            success: resultSCreatePOC.success,
            message: resultSCreatePOC.message,
            data: resultSCreatePOC?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to create Points of Contact: ${error}`,
        })
    }
};

// region cUpdatePOC
export const cUpdatePOC = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_POC_Update.safeParse(req.body)

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Points of Contact data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSUpdatePOC = await sUpdatePOC(String(req.params.id), validatedSchema.data, currentUserId)

        return res.status(resultSUpdatePOC.status).json({
            success: resultSUpdatePOC.success,
            message: resultSUpdatePOC.message,
            data: resultSUpdatePOC?.data
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to update Points of Contact: ${error}`
        })
    }
}

// region cDeletePOC
export const cDeletePOC = async (req: Request, res: Response) => {
    try {
        const resultSDeletePOC = await sDeletePOC(String(req.params.id))

        return res.status(resultSDeletePOC.status).json({
            success: resultSDeletePOC.success,
            message: resultSDeletePOC.message,
            data: resultSDeletePOC?.data
        })

    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to delete Points of Contact: ${error}`
        })
    }
}

// region cGetPOCOne
export const cGetPOCOne = async (req: Request, res: Response) => {
    try {
        const resultSGetPOCOne = await sGetPOCOne(String(req.params.id))

        return res.status(resultSGetPOCOne.status).json({
            success: resultSGetPOCOne.success,
            message: resultSGetPOCOne.message,
            data: resultSGetPOCOne?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Points of Contact: ${error}`
        })
    }
};

// region cGetPOCAll
export const cGetPOCAll = async (req: Request, res: Response) => {
    try {
        const resultSGetPOCAll = await sGetPOCAll()

        return res.status(200).json({
            success: resultSGetPOCAll.success,
            message: resultSGetPOCAll.message,
            data: resultSGetPOCAll?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Points of Contact: ${error}`
        })
    }
}
import { Request, Response } from "express";
import * as quickLinksService from "./service.ts";
import { S_Quick_Links_Create, S_Quick_Links_Update } from "./schema.ts";
import { getUserIdFromTokenAccess } from "../../../helpers/token.ts";


// region cCreateQuickLinks
export const cCreateQuickLinks = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Quick_Links_Create.safeParse(req.body)
        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Quick Links data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSCreateQuickLinks = await quickLinksService.sCreateQuickLinks(validatedSchema.data, currentUserId)

        return res.status(resultSCreateQuickLinks.status).json({
            success: resultSCreateQuickLinks.success,
            message: resultSCreateQuickLinks.message,
            data: resultSCreateQuickLinks?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to create Quick Links: ${error}`,
        })
    }
};

// region cUpdateQuickLinks
export const cUpdateQuickLinks = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Quick_Links_Update.safeParse(req.body)

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Quick Links data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSUpdateQuickLinks = await quickLinksService.sUpdateQuickLinks(String(req.params.id), validatedSchema.data, currentUserId)

        return res.status(resultSUpdateQuickLinks.status).json({
            success: resultSUpdateQuickLinks.success,
            message: resultSUpdateQuickLinks.message,
            data: resultSUpdateQuickLinks?.data
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to update Quick Links: ${error}`
        })
    }
}

// region cDeleteQuickLinks
export const cDeleteQuickLinks = async (req: Request, res: Response) => {
    try {
        const resultSDeleteQuickLinks = await quickLinksService.sDeleteQuickLinks(String(req.params.id))

        return res.status(resultSDeleteQuickLinks.status).json({
            success: resultSDeleteQuickLinks.success,
            message: resultSDeleteQuickLinks.message,
            data: resultSDeleteQuickLinks?.data
        })

    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to delete Quick Links: ${error}`
        })
    }
}

// region cGetQuickLinksOne
export const cGetQuickLinksOne = async (req: Request, res: Response) => {
    try {
        const resultSGetQuickLinksOne = await quickLinksService.sGetQuickLinksOne(String(req.params.id))

        return res.status(resultSGetQuickLinksOne.status).json({
            success: resultSGetQuickLinksOne.success,
            message: resultSGetQuickLinksOne.message,
            data: resultSGetQuickLinksOne?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Quick Links: ${error}`
        })
    }
};

// region cGetQuickLinksAll
export const cGetQuickLinksAll = async (req: Request, res: Response) => {
    try {
        const resultSGetQuickLinksAll = await quickLinksService.sGetQuickLinksAll()

        return res.status(200).json({
            success: resultSGetQuickLinksAll.success,
            message: resultSGetQuickLinksAll.message,
            data: resultSGetQuickLinksAll?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Quick Links: ${error}`
        })
    }
}
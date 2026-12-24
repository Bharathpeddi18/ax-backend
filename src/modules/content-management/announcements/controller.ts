import { Request, Response } from "express";
import * as announcementsService from "./service.ts";
import { S_AnnouncementsCreate, S_AnnouncementsUpdate } from "./schema.ts";
import { getUserIdFromTokenAccess } from "../../../helpers/token.ts";


// region cCreateAnnouncements
export const cCreateAnnouncements = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_AnnouncementsCreate.safeParse(req.body)
        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Announcements data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSCreateAnnouncements = await announcementsService.sCreateAnnouncements(validatedSchema.data, currentUserId)

        return res.status(resultSCreateAnnouncements.status).json({
            success: resultSCreateAnnouncements.success,
            message: resultSCreateAnnouncements.message,
            data: resultSCreateAnnouncements?.data,
        })
    }
    catch(error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to create Announcements: ${error}`,
        })
    }
};

// region cUpdateAnnouncements
export const cUpdateAnnouncements = async (req: Request, res: Response) => {
    try{
        const validatedSchema = S_AnnouncementsUpdate.safeParse(req.body)

        if(!validatedSchema.success){
            return res.status(400).json({
                success: false,
                message: `Invalid Announcements data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSUpdateAnnouncements = await announcementsService.sUpdateAnnouncements(String(req.params.id),validatedSchema.data, currentUserId)

        return res.status(resultSUpdateAnnouncements.status).json({
            success: resultSUpdateAnnouncements.success,
            message: resultSUpdateAnnouncements.message,
            data: resultSUpdateAnnouncements?.data
        })
    }
    catch(error:any){
        return res.status(500).json({
            success: false,
            message: `Failed to update Announcements: ${error}`
        })
    }
}

// region cDeleteAnnouncements
export const cDeleteAnnouncements = async (req: Request, res: Response) => {
    try{
        const resultSDeleteAnnouncements = await announcementsService.sDeleteAnnouncements(String(req.params.id))

        return res.status(resultSDeleteAnnouncements.status).json({
            success: resultSDeleteAnnouncements.success,
            message: resultSDeleteAnnouncements.message,
            data: resultSDeleteAnnouncements?.data
        })

    }
    catch(error:any){
        return res.status(500).json({
            success: false,
            message: `Failed to delete Announcements: ${error}`
        })
    }
}

// region cGetAnnouncementsOne
export const cGetAnnouncementsOne = async (req: Request, res: Response) => {
    try {
        const resultSGetAnnouncementsOne = await announcementsService.sGetAnnouncementsOne(String(req.params.id))

        return res.status(resultSGetAnnouncementsOne.status).json({
            success: resultSGetAnnouncementsOne.success,
            message: resultSGetAnnouncementsOne.message,
            data: resultSGetAnnouncementsOne?.data,
        })
    }
    catch(error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Announcements: ${error}`
        })
    }
};

// region cGetAnnouncementsALL
export const cGetAnnouncementsAll = async (req: Request, res: Response) => {
    try {
        const resultSGetAnnouncementsAll = await announcementsService.sGetAnnouncementsAll()

        return res.status(200).json({
            success: resultSGetAnnouncementsAll.success,
            message: resultSGetAnnouncementsAll.message,
            data: resultSGetAnnouncementsAll?.data,
        })
    }
    catch(error: any){
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Announcements: ${error}`
        })
    }
}

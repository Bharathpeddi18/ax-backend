import { Request, Response } from "express";
import * as announcementService from "./service.ts";
import { S_AnnouncementCreate, S_AnnouncementUpdate } from "./schema.ts";
import { getUserIdFromTokenAccess } from "../../../helpers/token.ts";


// region cCreateAnnouncement
export const cCreateAnnouncement = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_AnnouncementCreate.safeParse(req.body)
        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Announcement data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSCreateAnnouncement = await announcementService.sCreateAnnouncement(validatedSchema.data, currentUserId)

        return res.status(resultSCreateAnnouncement.status).json({
            success: resultSCreateAnnouncement.success,
            message: resultSCreateAnnouncement.message,
            data: resultSCreateAnnouncement?.data,
        })
    }
    catch(error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to create Announcement: ${error}`,
        })
    }
};

// region cUpdateAnnouncement
export const cUpdateAnnouncement = async (req: Request, res: Response) => {
    try{
        const validatedSchema = S_AnnouncementUpdate.safeParse(req.body)

        if(!validatedSchema.success){
            return res.status(400).json({
                success: false,
                message: `Invalid Announcement data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSUpdateAnnouncement = await announcementService.sUpdateAnnouncement(String(req.params.id),validatedSchema.data, currentUserId)

        return res.status(resultSUpdateAnnouncement.status).json({
            success: resultSUpdateAnnouncement.success,
            message: resultSUpdateAnnouncement.message,
            data: resultSUpdateAnnouncement?.data
        })
    }
    catch(error:any){
        return res.status(500).json({
            success: false,
            message: `Failed to update Announcement: ${error}`
        })
    }
}

// region cDeleteAnnouncement
export const cDeleteAnnouncement = async (req: Request, res: Response) => {
    try{
        const resultSDeleteAnnouncement = await announcementService.sDeleteAnnouncement(String(req.params.id))

        return res.status(resultSDeleteAnnouncement.status).json({
            success: resultSDeleteAnnouncement.success,
            message: resultSDeleteAnnouncement.message,
            data: resultSDeleteAnnouncement?.data
        })

    }
    catch(error:any){
        return res.status(500).json({
            success: false,
            message: `Failed to delete Announcement: ${error}`
        })
    }
}

// region cGetAnnouncement
export const cGetAnnouncement = async (req: Request, res: Response) => {
    try {
        const resultSGetAnnouncement = await announcementService.sGetAnnouncement(String(req.params.id))

        return res.status(resultSGetAnnouncement.status).json({
            success: resultSGetAnnouncement.success,
            message: resultSGetAnnouncement.message,
            data: resultSGetAnnouncement?.data,
        })
    }
    catch(error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Announcement: ${error}`
        })
    }
};

// region cGetAnnouncementALL
export const cGetAnnouncementAll = async (req: Request, res: Response) => {
    try {
        const resultSGetAnnouncementAll = await announcementService.sGetAnnouncementAll()

        return res.status(200).json({
            success: resultSGetAnnouncementAll.success,
            message: resultSGetAnnouncementAll.message,
            data: resultSGetAnnouncementAll?.data,
        })
    }
    catch(error: any){
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Announcements: ${error}`
        })
    }
}
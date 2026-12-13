import { NextFunction, Request, Response } from "express";
import * as announcementService from "./service.ts";
import { S_AnnouncementCreate, S_AnnouncementUpdate } from "./schema.ts";
import { getUserIdFromTokenAccess } from "../../../helpers/token.ts";
import { blobDelete, blobDownload, blobUpload } from "../../../services/azure-blob.ts";
import { randomUUID } from "node:crypto";
import { pipeline } from "node:stream/promises";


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

// region cUploadAnnouncementFile
export const cUploadAnnouncementFile = async (req: Request,res: Response,next: NextFunction) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "File is required"
            });
        }

        const blobName = randomUUID();

        const response = await blobUpload(
            "announcements",
            blobName,
            req.file.buffer,
            req.file.mimetype
        );

        return res.status(201).json({
            success: true,
            message: "File uploaded successfully",
            data: response
        })

    } catch (error) {
        next(error)
    }
}

// region cDownloadAnnouncementFile
export const cDownloadAnnouncementFile = async (req: Request,res: Response,next: NextFunction) => {
    try{
        const blobName = req.params.blobName

        if(!blobName || typeof blobName !== 'string'){
            return res.status(400).json({
                success: false,
                message: "Blob name is required"
            });
        }

        const response = await blobDownload('announcements', blobName)

        if(!response.readableStreamBody){
            throw new Error("File stream unavailable");
        }

        res.setHeader(
            "Content-Type",
            response.contentType || "application/octet-stream"
        );

        res.setHeader(
            "content-Disposition",
            "attachment"
        )

        if (response.contentLength !== undefined) {
            res.setHeader(
                "Content-Length",
                response.contentLength
            );
        }

        await pipeline(response.readableStreamBody, res);
    }
    catch(error: any){
        next(error)
    }
}

// region cDeleteAnnouncementFile
export const cDeleteAnnouncementFile = async (req: Request,res: Response,next: NextFunction) => {
    try{
        const blobName = req.params.blobName

        if(!blobName || typeof blobName !== 'string'){
            return res.status(400).json({
                success: false,
                message: "Blob name is required"
            });
        }

        const isDeleted = await blobDelete('announcements', blobName)

        if(!isDeleted){
            return res.status(404).json({
                success: false,
                message: "File not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "File deleted successfully"
        });
    }
    catch(error: any){
        next(error)
    }
}

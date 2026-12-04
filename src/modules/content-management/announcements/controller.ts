import { Request, Response } from "express";
import * as announcementService from "./service.ts";
import { schemaAnnouncement } from "./schema.ts";


// region create
export const createAnnouncement = async (req: Request, res: Response) => {
    try {
        const validatedData = schemaAnnouncement.safeParse(req.body)

        if (!validatedData.success) {
            res.status(400).json({
                success: false,
                message: `Invalid Announcement data: ${validatedData.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
            return
        }

        const announcement = await announcementService.createAnnouncement(validatedData.data)

        res.status(201).json({
            success: true,
            message: "Announcement created successfully",
            data: announcement,
        })
        return
    }
    catch(error: any) {
        res.status(500).json({
            success: false,
            message: `Failed to create Announcement: ${error}`,
        })
    }
};

// region update
export const updateAnnouncement = async (req: Request, res: Response) => {
    try{
        const validatedData = schemaAnnouncement.safeParse(req.body)

        if(!validatedData.success){
            res.status(400).json({
                success: false,
                message: `Invalid Announcement data: ${validatedData.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
            return
        }

        const announcement = await announcementService.updateAnnouncement(String(req.params.id),validatedData.data)

        res.status(201).json({
            success: true,
            message: "Announcement updated successfully",
            data: announcement,
        })
        return
    }
    catch(error:any){
        res.status(500).json({
            success: false,
            message: `Failed to update Announcement: ${error}`
        })
    }
}

// region dalete
export const deleteAnnouncement = async (req: Request, res: Response) => {
    try{
        const announcement = await announcementService.deleteAnnouncement(String(req.params.id))

        if (!announcement) {
            res.status(404).json({
                success: false,
                message: "Announcement not found",
            })
            return
        }

        res.status(201).json({
            success: true,
            message: "Announcement deleted successfully",
            data: announcement,
        })
        return

    }
    catch(error:any){
        res.status(500).json({
            success: false,
            message: `Failed to delete Announcement: ${error}`
        })
    }
}

// region getOne
export const getAnnouncement = async (req: Request, res: Response) => {
    try {
        const announcement = await announcementService.getAnnouncement(String(req.params.id))

        if (!announcement) {
            res.status(404).json({
                success: false,
                message: "Announcement not found",
            })
            return
        }

        res.status(200).json({
            success: true,
            message: "Announcement retrieved successfully",
            data: announcement,
        })
        return
    }
    catch(error: any) {
        res.status(500).json({
            success: false,
            message: `Failed to retrieve Announcement: ${error}`
        })
    }
};

// region getAll
export const getAllAnnouncements = async (req: Request, res: Response) => {
    try {
        const announcements = await announcementService.getAllAnnouncements()

        res.status(200).json({
            success: true,
            message: "Announcements retrieved successfully",
            data: announcements,
        })
        return
    }
    catch(error: any){
        res.status(500).json({
            success: false,
            message: `Failed to retrieve Announcements: ${error}`
        })
    }
}
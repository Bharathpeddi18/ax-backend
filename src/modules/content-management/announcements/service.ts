import prisma from "../../../config/prisma.ts";
import type { T_Announcement_Update, T_Announcement_Create } from "./types.ts";

// region sCreateAnnouncement
export const sCreateAnnouncement = async (announcementData: T_Announcement_Create, currentUserId: string) => {

    const dbResponse = await prisma.table_announcements.create({ 
        data: {
            ...announcementData,
            created_by: currentUserId,
            created_at: new Date(),
            modified_by: currentUserId,
            modified_at: new Date(),
        }
     })

    return {
        status: 201,
        success: true,
        message: 'Successfully created Announcement',
        data: dbResponse
    }
}

// region sUpdateAnnouncement
export const sUpdateAnnouncement = async (announcementId: string, announcementData: T_Announcement_Update, currentUserId: string) => {

    const dbResponse = await prisma.table_announcements.update({
        data: { 
            ...announcementData,
            modified_by: currentUserId,
            modified_at: new Date(),
        },
        where: {
            id: announcementId
        }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to update Announcement',
            data: dbResponse
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully updated Announcement',
        data: dbResponse
    }
}

// region sDeleteAnnouncement
export const sDeleteAnnouncement = async (announcementId: string) => {

    const dbResponse = await prisma.table_announcements.delete({
        where: { id: announcementId }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to delete Announcement',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully deleted Announcement',
        data: dbResponse
    }
}

// region sGetAnnouncement
export const sGetAnnouncement = async (announcementId: string) => {

    const dbResponse = await prisma.table_announcements.findUnique({
        where: { id: announcementId }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to retrieve Announcement',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Announcement',
        data: dbResponse
    }
};

// region sGetAnnouncementAll
export const sGetAnnouncementAll = async () => {
    const dbResponse = await prisma.table_announcements.findMany({
        orderBy: {
            modified_at: 'desc'
        }
    });

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Announcements',
        data: dbResponse
    }
};
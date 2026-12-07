import prisma from "../../../config/prisma.ts";
import type { I_Announcement, T_Announcement_Update, T_Announcement_Create } from "./types.ts";

// region create
export const createAnnouncement = async (data: T_Announcement_Create) => {
    return await prisma.table_announcements.create({ data })
}

// region update
export const updateAnnouncement = async (announcementId: string, data: T_Announcement_Update) => {


    return await prisma.table_announcements.update({
        data,
        where: { id: announcementId }
    })
}

// region delete
export const deleteAnnouncement = async (announcementId: string) => {
    return await prisma.table_announcements.delete({
        where: { id: announcementId }
    })
}

// region getOne
export const getAnnouncement = async (announcementId: string): Promise<I_Announcement | null> => {
    return await prisma.table_announcements.findUnique({
        where: { id: announcementId }
    })
};

// region getAll
export const getAllAnnouncements = async (): Promise<I_Announcement[] | null> => {
    return await prisma.table_announcements.findMany({
        orderBy: {
            modified_at: 'desc'
        }
    });
};
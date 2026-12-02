import { DB_TABLE_NAMES } from "../../../config/global.config.ts";
import prisma from "../../../config/prisma.ts";
import { I_Announcement } from "./types.ts";


// create
export const createAnnouncement = async (data: Omit<I_Announcement, 'id'>) => {
    await prisma.table_announcements.create({
        data
    })
};

// update
export const updateAnnouncement = async (announcementId: number, data: Omit<I_Announcement, 'id' | 'created_by' | 'created_at'>) => {
    await prisma.table_announcements.update({
        data,
        where: {id: announcementId}
    })
}

// delete
export const deleteAnnouncement = async (announcementId: number) => {
    return await prisma.table_announcements.delete({
        where: { id: announcementId }
    })
}

// getOne
export const getAnnouncement = async (announcementId: number) => {
    return await prisma.table_announcements.findUnique({
        where: { id: announcementId }
    })
};

// getAll
export const getAllAnnouncements = async () => {
    return await prisma.table_announcements.findMany({
        orderBy: {
            modified_at: 'desc'
        }
    });
};
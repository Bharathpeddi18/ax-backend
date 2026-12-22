import prisma from "../../../config/prisma.ts";
import type { T_Quick_Links_Create, T_Quick_Links_Update } from "./types.ts";

// region sCreateQuickLinks
export const sCreateQuickLinks = async (quickLinksData: T_Quick_Links_Create, currentUserId: string) => {

    const dbResponse = await prisma.table_quick_links.create({
        data: {
            ...quickLinksData,
            created_by: currentUserId,
            created_at: new Date(),
            modified_by: currentUserId,
            modified_at: new Date(),
        }
    })

    return {
        status: 201,
        success: true,
        message: 'Successfully created Quick Links',
        data: dbResponse
    }
}

// region sUpdateQuickLinks
export const sUpdateQuickLinks = async (quickLinksId: string, quickLinksData: T_Quick_Links_Update, currentUserId: string) => {

    const dbResponse = await prisma.table_quick_links.update({
        data: {
            ...quickLinksData,
            modified_by: currentUserId,
            modified_at: new Date(),
        },
        where: {
            id: quickLinksId
        }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to update Quick Links',
            data: dbResponse
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully updated Quick Links',
        data: dbResponse
    }
}

// region sDeleteQuickLinks
export const sDeleteQuickLinks = async (quickLinksId: string) => {

    const dbResponse = await prisma.table_quick_links.delete({
        where: { id: quickLinksId }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to delete Quick Links',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully deleted Quick Links',
        data: dbResponse
    }
}

// region sGetQuickLinksOne
export const sGetQuickLinksOne = async (quickLinksId: string) => {

    const dbResponse = await prisma.table_quick_links.findUnique({
        where: {
            id: quickLinksId
        },
        include: {
            creator: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    photo_url: true,
                }
            },
            modifier: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    photo_url: true,
                }
            }
        }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to retrieve Quick Links',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Quick Links',
        data: dbResponse
    }
};

// region sGetQuickLinksAll
export const sGetQuickLinksAll = async () => {

    const dbResponse = await prisma.table_quick_links.findMany({
        orderBy: {
            modified_at: 'desc'
        },
        include: {
            creator: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    photo_url: true,
                }
            },
            modifier: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    photo_url: true,
                }
            }
        }
    });

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Quick Links',
        data: dbResponse
    }
};
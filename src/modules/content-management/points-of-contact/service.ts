import prisma from "../../../config/prisma.ts";
import type { T_POC_Create, T_POC_Update } from "./types.ts";

// region sCreatePOC
export const sCreatePOC = async (pocData: T_POC_Create, currentUserId: string) => {

    const dbResponse = await prisma.table_points_of_contact.create({
        data: {
            ...pocData,
            created_by: currentUserId,
            created_at: new Date(),
            modified_by: currentUserId,
            modified_at: new Date(),
        }
    })

    return {
        status: 201,
        success: true,
        message: 'Successfully created Points of Contact',
        data: dbResponse
    }
}

// region sUpdatePOC
export const sUpdatePOC = async (pocId: string, pocData: T_POC_Update, currentUserId: string) => {

    const dbResponse = await prisma.table_points_of_contact.update({
        data: {
            ...pocData,
            modified_by: currentUserId,
            modified_at: new Date(),
        },
        where: {
            id: pocId
        }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to update Points of Contact',
            data: dbResponse
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully updated Points of Contact',
        data: dbResponse
    }
}

// region sDeletePOC
export const sDeletePOC = async (pocId: string) => {

    const dbResponse = await prisma.table_points_of_contact.delete({
        where: { id: pocId }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to delete Points of Contact',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully deleted Points of Contact',
        data: dbResponse
    }
}

// region sGetPOCOne
export const sGetPOCOne = async (pocId: string) => {

    const dbResponse = await prisma.table_points_of_contact.findUnique({
        where: {
            id: pocId
        },
        include: {
            user: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    email: true,
                    photo_url: true,
                    designation: true,
                }
            },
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
            message: 'Failed to retrieve Points of Contact',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Points of Contact',
        data: dbResponse
    }
};

// region sGetPOCAll
export const sGetPOCAll = async () => {

    const dbResponse = await prisma.table_points_of_contact.findMany({
        orderBy: {
            modified_at: 'desc'
        },
        include: {
            user: {
                select: {
                    id: true,
                    first_name: true,
                    last_name: true,
                    email: true,
                    photo_url: true,
                    designation: true,
                }
            },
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
        message: 'Successfully retrieved Points of Contact',
        data: dbResponse
    }
};
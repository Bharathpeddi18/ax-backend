import prisma from "../../../config/prisma.ts";

// region sGetGroupAll
export const sGetGroupAll = async () => {
    const dbResponse = await prisma.table_groups.findMany({
        select: {
            id: true,
            title: true,
            description: true,
        },
        orderBy: {
            title: 'asc'
        }
    });

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Groups',
        data: dbResponse
    };
};

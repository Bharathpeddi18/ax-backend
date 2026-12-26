import prisma from "../../../config/prisma.ts";

// region sGetPermissionAll
export const sGetPermissionAll = async () => {
    const dbResponse = await prisma.table_permissions.findMany({
        select: {
            id: true,
            title: true,
        },
        orderBy: {
            title: 'asc'
        }
    });

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Permissions',
        data: dbResponse
    };
};

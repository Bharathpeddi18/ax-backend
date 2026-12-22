import prisma from "../../../config/prisma.ts";
import { KEYS_CACHE } from "../../../contants/keys-cache-redis.ts";
import { redisCacheDel, redisCacheGet, redisCacheSet } from "../../../services/cache-redis.ts";
import type { T_Announcements_Update, T_Announcements_Create } from "./types.ts";

// region sCreateAnnouncements
export const sCreateAnnouncements = async (announcementsData: T_Announcements_Create, currentUserId: string) => {

    const dbResponse = await prisma.table_announcements.create({ 
        data: {
            ...announcementsData,
            created_by: currentUserId,
            created_at: new Date(),
            modified_by: currentUserId,
            modified_at: new Date(),
        }
     })

    const redisCacheInvalidation = await redisCacheDel(KEYS_CACHE.ANNOUNCEMENTS.ALL)
    console.log(`Announcements Create: Redis Cache INVALIDATION: ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

    return {
        status: 201,
        success: true,
        message: 'Successfully created Announcements',
        data: dbResponse
    }
}

// region sUpdateAnnouncements
export const sUpdateAnnouncements = async (announcementsId: string, announcementsData: T_Announcements_Update, currentUserId: string) => {

    const dbResponse = await prisma.table_announcements.update({
        data: { 
            ...announcementsData,
            modified_by: currentUserId,
            modified_at: new Date(),
        },
        where: {
            id: announcementsId
        }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to update Announcements',
            data: dbResponse
        }
    }

    const redisCacheInvalidation = await Promise.all([
        redisCacheDel(KEYS_CACHE.ANNOUNCEMENTS.BY_ID(announcementsId)),
        redisCacheDel(KEYS_CACHE.ANNOUNCEMENTS.ALL)
    ]).then(results => results.every(item => item=== true))

    console.log(`Announcements Update: Redis Cache INVALIDATION ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully updated Announcements',
        data: dbResponse
    }
}

// region sDeleteAnnouncements
export const sDeleteAnnouncements = async (announcementsId: string) => {

    const dbResponse = await prisma.table_announcements.delete({
        where: { id: announcementsId }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to delete Announcements',
        }
    }

    const redisCacheInvalidation = await Promise.all([
        redisCacheDel(KEYS_CACHE.ANNOUNCEMENTS.BY_ID(announcementsId)),
        redisCacheDel(KEYS_CACHE.ANNOUNCEMENTS.ALL)
    ]).then(results => results.every(item => item=== true))
    console.log(`Announcements Delete: Redis Cache INVALIDATION ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully deleted Announcements',
        data: dbResponse
    }
}

// region sGetAnnouncements
export const sGetAnnouncementsOne = async (announcementsId: string) => {

    const cachedData = await redisCacheGet(KEYS_CACHE.ANNOUNCEMENTS.BY_ID(announcementsId))
    if(cachedData){
        console.log("Announcements: Redis Cache HIT")
        return {
            status: 200,
            success: true,
            message: 'Successfully retrieved Announcements',
            data: cachedData
        }
    }
    
    console.log("Announcements: Redis Cache MISS")

    const dbResponse = await prisma.table_announcements.findUnique({
        where: {
            id: announcementsId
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
            message: 'Failed to retrieve Announcements',
        }
    }

    const redisCacheStored = await redisCacheSet(KEYS_CACHE.ANNOUNCEMENTS.BY_ID(announcementsId), dbResponse)
    console.log(`Announcements: Redis Cache SET: ${redisCacheStored ? 'PASSED' : 'FAILED'}`)
    
    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Announcements',
        data: dbResponse
    }
};

// region sGetAnnouncementsAll
export const sGetAnnouncementsAll = async () => {
    const cachedData = await redisCacheGet(KEYS_CACHE.ANNOUNCEMENTS.ALL)

    if(cachedData){
        console.log("Announcements: Redis Cache HIT")
        return {
            status: 200,
            success: true,
            message: 'Successfully retrieved Announcements',
            data: cachedData
        }
    }

    console.log("Announcements: Redis Cache MISS")


    const dbResponse = await prisma.table_announcements.findMany({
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

    const redisCacheStored = await redisCacheSet(KEYS_CACHE.ANNOUNCEMENTS.ALL, dbResponse)
    console.log(`Announcements ALL: Redis Cache SET: ${redisCacheStored ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Announcements',
        data: dbResponse
    }
};

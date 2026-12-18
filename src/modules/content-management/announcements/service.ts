import prisma from "../../../config/prisma.ts";
import { CACHE_KEYS } from "../../../contants/cache-keys-redis.ts";
import { redisCacheDel, redisCacheGet, redisCacheSet } from "../../../services/cache-redis.ts";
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

    const redisCacheInvalidation = await redisCacheDel(CACHE_KEYS.ANNOUNCEMENTS.ALL)
    console.log(`Announcement Create: Redis Cache INVALIDATION: ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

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

    const redisCacheInvalidation = await Promise.all([
        redisCacheDel(CACHE_KEYS.ANNOUNCEMENTS.BY_ID(announcementId)),
        redisCacheDel(CACHE_KEYS.ANNOUNCEMENTS.ALL)
    ]).then(results => results.every(item => item=== true))

    console.log(`Announcement Update: Redis Cache INVALIDATION ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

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

    const redisCacheInvalidation = await Promise.all([
        redisCacheDel(CACHE_KEYS.ANNOUNCEMENTS.BY_ID(announcementId)),
        redisCacheDel(CACHE_KEYS.ANNOUNCEMENTS.ALL)
    ]).then(results => results.every(item => item=== true))
    console.log(`Announcement Delete: Redis Cache INVALIDATION ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully deleted Announcement',
        data: dbResponse
    }
}

// region sGetAnnouncement
export const sGetAnnouncement = async (announcementId: string) => {

    const cachedData = await redisCacheGet(CACHE_KEYS.ANNOUNCEMENTS.BY_ID(announcementId))
    if(cachedData){
        console.log("Announcement: Redis Cache HIT")
        return {
            status: 200,
            success: true,
            message: 'Successfully retrieved Announcement',
            data: cachedData
        }
    }
    
    console.log("Announcement: Redis Cache MISS")

    const dbResponse = await prisma.table_announcements.findUnique({
        where: {
            id: announcementId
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
            message: 'Failed to retrieve Announcement',
        }
    }

    const redisCacheStored = await redisCacheSet(CACHE_KEYS.ANNOUNCEMENTS.BY_ID(announcementId), dbResponse)
    console.log(`Announcement: Redis Cache SET: ${redisCacheStored ? 'PASSED' : 'FAILED'}`)
    
    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Announcement',
        data: dbResponse
    }
};

// region sGetAnnouncementAll
export const sGetAnnouncementAll = async () => {
    const cachedData = await redisCacheGet(CACHE_KEYS.ANNOUNCEMENTS.ALL)

    if(cachedData){
        console.log("Announcement: Redis Cache HIT")
        return {
            status: 200,
            success: true,
            message: 'Successfully retrieved Announcements',
            data: cachedData
        }
    }

    console.log("Announcement: Redis Cache MISS")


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

    const redisCacheStored = await redisCacheSet(CACHE_KEYS.ANNOUNCEMENTS.ALL, dbResponse)
    console.log(`Announcement ALL: Redis Cache SET: ${redisCacheStored ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Announcements',
        data: dbResponse
    }
};
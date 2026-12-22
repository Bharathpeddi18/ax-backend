import prisma from "../../../config/prisma.ts";
import { KEYS_CACHE } from "../../../contants/keys-cache-redis.ts";
import { redisCacheDel, redisCacheGet, redisCacheSet } from "../../../services/cache-redis.ts";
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

    const redisCacheInvalidation = await redisCacheDel(KEYS_CACHE.QUICK_LINKS.ALL)
    console.log(`Quick Links Create: Redis Cache INVALIDATION: ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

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

    const redisCacheInvalidation = await Promise.all([
        redisCacheDel(KEYS_CACHE.QUICK_LINKS.BY_ID(quickLinksId)),
        redisCacheDel(KEYS_CACHE.QUICK_LINKS.ALL)
    ]).then(results => results.every(item => item === true))

    console.log(`Quick Links Update: Redis Cache INVALIDATION ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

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

    const redisCacheInvalidation = await Promise.all([
        redisCacheDel(KEYS_CACHE.QUICK_LINKS.BY_ID(quickLinksId)),
        redisCacheDel(KEYS_CACHE.QUICK_LINKS.ALL)
    ]).then(results => results.every(item => item === true))

    console.log(`Quick Links Delete: Redis Cache INVALIDATION ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully deleted Quick Links',
        data: dbResponse
    }
}

// region sGetQuickLinksOne
export const sGetQuickLinksOne = async (quickLinksId: string) => {

    const cachedData = await redisCacheGet(KEYS_CACHE.QUICK_LINKS.BY_ID(quickLinksId))

    if (cachedData) {
        console.log("Quick Links: Redis Cache HIT")
        return {
            status: 200,
            success: true,
            message: 'Successfully retrieved Quick Links',
            data: cachedData
        }
    }

    console.log("Quick Links: Redis Cache MISS")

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

    const redisCacheStored = await redisCacheSet(KEYS_CACHE.QUICK_LINKS.BY_ID(quickLinksId), dbResponse)
    console.log(`Quick Links: Redis Cache SET: ${redisCacheStored ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Quick Links',
        data: dbResponse
    }
};

// region sGetQuickLinksAll
export const sGetQuickLinksAll = async () => {

    const cachedData = await redisCacheGet(KEYS_CACHE.QUICK_LINKS.ALL)

    if (cachedData) {
        console.log("Quick Links: Redis Cache HIT")
        return {
            status: 200,
            success: true,
            message: 'Successfully retrieved Quick Links',
            data: cachedData
        }
    }

    console.log("Quick Links: Redis Cache MISS")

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

    const redisCacheStored = await redisCacheSet(KEYS_CACHE.QUICK_LINKS.ALL, dbResponse)
    console.log(`Quick Links ALL: Redis Cache SET: ${redisCacheStored ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Quick Links',
        data: dbResponse
    }
};
import prisma from "../../../config/prisma.ts";
import { KEYS_CACHE } from "../../../contants/keys-cache-redis.ts";
import { redisCacheDel, redisCacheGet, redisCacheSet } from "../../../services/cache-redis.ts";
import type { T_Knowledge_Articles_Create, T_Knowledge_Articles_Update } from "./types.ts";

// region sCreateKnowledgeArticles
export const sCreateKnowledgeArticles = async (knowledgeArticlesData: T_Knowledge_Articles_Create, currentUserId: string) => {

    const dbResponse = await prisma.table_knowledge_articles.create({
        data: {
            ...knowledgeArticlesData,
            created_by: currentUserId,
            created_at: new Date(),
            modified_by: currentUserId,
            modified_at: new Date(),
        }
    })

    const redisCacheInvalidation = await redisCacheDel(KEYS_CACHE.KNOWLEDGE_ARTICLES.ALL)
    console.log(`Knowledge Articles Create: Redis Cache INVALIDATION: ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

    return {
        status: 201,
        success: true,
        message: 'Successfully created Knowledge Articles',
        data: dbResponse
    }
}

// region sUpdateKnowledgeArticles
export const sUpdateKnowledgeArticles = async (knowledgeArticlesId: string, knowledgeArticlesData: T_Knowledge_Articles_Update, currentUserId: string) => {

    const dbResponse = await prisma.table_knowledge_articles.update({
        data: {
            ...knowledgeArticlesData,
            modified_by: currentUserId,
            modified_at: new Date(),
        },
        where: {
            id: knowledgeArticlesId
        }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to update Knowledge Articles',
            data: dbResponse
        }
    }

    const redisCacheInvalidation = await Promise.all([
        redisCacheDel(KEYS_CACHE.KNOWLEDGE_ARTICLES.BY_ID(knowledgeArticlesId)),
        redisCacheDel(KEYS_CACHE.KNOWLEDGE_ARTICLES.ALL)
    ]).then(results => results.every(item => item === true))

    console.log(`Knowledge Articles Update: Redis Cache INVALIDATION ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully updated Knowledge Articles',
        data: dbResponse
    }
}

// region sDeleteKnowledgeArticles
export const sDeleteKnowledgeArticles = async (knowledgeArticlesId: string) => {

    const dbResponse = await prisma.table_knowledge_articles.delete({
        where: { id: knowledgeArticlesId }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to delete Knowledge Articles',
        }
    }

    const redisCacheInvalidation = await Promise.all([
        redisCacheDel(KEYS_CACHE.KNOWLEDGE_ARTICLES.BY_ID(knowledgeArticlesId)),
        redisCacheDel(KEYS_CACHE.KNOWLEDGE_ARTICLES.ALL)
    ]).then(results => results.every(item => item === true))

    console.log(`Knowledge Articles Delete: Redis Cache INVALIDATION ${redisCacheInvalidation ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully deleted Knowledge Articles',
        data: dbResponse
    }
}

// region sGetKnowledgeArticlesOne
export const sGetKnowledgeArticlesOne = async (knowledgeArticlesId: string) => {

    const cachedData = await redisCacheGet(KEYS_CACHE.KNOWLEDGE_ARTICLES.BY_ID(knowledgeArticlesId))

    if (cachedData) {
        console.log("Knowledge Articles: Redis Cache HIT")
        return {
            status: 200,
            success: true,
            message: 'Successfully retrieved Knowledge Articles',
            data: cachedData
        }
    }

    console.log("Knowledge Articles: Redis Cache MISS")

    const dbResponse = await prisma.table_knowledge_articles.findUnique({
        where: {
            id: knowledgeArticlesId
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
            message: 'Failed to retrieve Knowledge Articles',
        }
    }

    const redisCacheStored = await redisCacheSet(KEYS_CACHE.KNOWLEDGE_ARTICLES.BY_ID(knowledgeArticlesId), dbResponse)
    console.log(`Knowledge Articles: Redis Cache SET: ${redisCacheStored ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Knowledge Articles',
        data: dbResponse
    }
};

// region sGetKnowledgeArticlesAll
export const sGetKnowledgeArticlesAll = async () => {

    const cachedData = await redisCacheGet(KEYS_CACHE.KNOWLEDGE_ARTICLES.ALL)

    if (cachedData) {
        console.log("Knowledge Articles: Redis Cache HIT")
        return {
            status: 200,
            success: true,
            message: 'Successfully retrieved Knowledge Articles',
            data: cachedData
        }
    }

    console.log("Knowledge Articles: Redis Cache MISS")

    const dbResponse = await prisma.table_knowledge_articles.findMany({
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

    const redisCacheStored = await redisCacheSet(KEYS_CACHE.KNOWLEDGE_ARTICLES.ALL, dbResponse)
    console.log(`Knowledge Articles ALL: Redis Cache SET: ${redisCacheStored ? 'PASSED' : 'FAILED'}`)

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Knowledge Articles',
        data: dbResponse
    }
};
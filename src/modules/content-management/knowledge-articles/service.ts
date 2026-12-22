import prisma from "../../../config/prisma.ts";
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

    return {
        status: 200,
        success: true,
        message: 'Successfully deleted Knowledge Articles',
        data: dbResponse
    }
}

// region sGetKnowledgeArticlesOne
export const sGetKnowledgeArticlesOne = async (knowledgeArticlesId: string) => {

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

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Knowledge Articles',
        data: dbResponse
    }
};

// region sGetKnowledgeArticlesAll
export const sGetKnowledgeArticlesAll = async () => {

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

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Knowledge Articles',
        data: dbResponse
    }
};
import { NextFunction, Request, Response } from "express";
import * as knowledgeArticlesService from "./service.ts";
import { S_Knowledge_Articles_Create, S_Knowledge_Articles_Update } from "./schema.ts";
import { getUserIdFromTokenAccess } from "../../../helpers/token.ts";


// region cCreateKnowledgeArticles
export const cCreateKnowledgeArticles = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Knowledge_Articles_Create.safeParse(req.body)
        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Knowledge Articles data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSCreateKnowledgeArticles = await knowledgeArticlesService.sCreateKnowledgeArticles(validatedSchema.data, currentUserId)

        return res.status(resultSCreateKnowledgeArticles.status).json({
            success: resultSCreateKnowledgeArticles.success,
            message: resultSCreateKnowledgeArticles.message,
            data: resultSCreateKnowledgeArticles?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to create Knowledge Articles: ${error}`,
        })
    }
};

// region cUpdateKnowledgeArticles
export const cUpdateKnowledgeArticles = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Knowledge_Articles_Update.safeParse(req.body)

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Knowledge Articles data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSUpdateKnowledgeArticles = await knowledgeArticlesService.sUpdateKnowledgeArticles(String(req.params.id), validatedSchema.data, currentUserId)

        return res.status(resultSUpdateKnowledgeArticles.status).json({
            success: resultSUpdateKnowledgeArticles.success,
            message: resultSUpdateKnowledgeArticles.message,
            data: resultSUpdateKnowledgeArticles?.data
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to update Knowledge Articles: ${error}`
        })
    }
}

// region cDeleteKnowledgeArticles
export const cDeleteKnowledgeArticles = async (req: Request, res: Response) => {
    try {
        const resultSDeleteKnowledgeArticles = await knowledgeArticlesService.sDeleteKnowledgeArticles(String(req.params.id))

        return res.status(resultSDeleteKnowledgeArticles.status).json({
            success: resultSDeleteKnowledgeArticles.success,
            message: resultSDeleteKnowledgeArticles.message,
            data: resultSDeleteKnowledgeArticles?.data
        })

    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to delete Knowledge Articles: ${error}`
        })
    }
}

// region cGetKnowledgeArticlesOne
export const cGetKnowledgeArticlesOne = async (req: Request, res: Response) => {
    try {
        const resultSGetKnowledgeArticlesOne = await knowledgeArticlesService.sGetKnowledgeArticlesOne(String(req.params.id))

        return res.status(resultSGetKnowledgeArticlesOne.status).json({
            success: resultSGetKnowledgeArticlesOne.success,
            message: resultSGetKnowledgeArticlesOne.message,
            data: resultSGetKnowledgeArticlesOne?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Knowledge Articles: ${error}`
        })
    }
};

// region cGetKnowledgeArticlesALL
export const cGetKnowledgeArticlesAll = async (req: Request, res: Response) => {
    try {
        const resultSGetKnowledgeArticlesAll = await knowledgeArticlesService.sGetKnowledgeArticlesAll()

        return res.status(200).json({
            success: resultSGetKnowledgeArticlesAll.success,
            message: resultSGetKnowledgeArticlesAll.message,
            data: resultSGetKnowledgeArticlesAll?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Knowledge Articles: ${error}`
        })
    }
}
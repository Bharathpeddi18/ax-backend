import { NextFunction, Request, Response } from "express";
import * as questionAndAnswersService from "./service.ts";
import { S_Question_And_Answers_Create, S_Question_And_Answers_Update } from "./schema.ts";
import { getUserIdFromTokenAccess } from "../../../helpers/token.ts";


// region cCreateQuestionAndAnswers
export const cCreateQuestionAndAnswers = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Question_And_Answers_Create.safeParse(req.body)
        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Question And Answers data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSCreateQuestionAndAnswers = await questionAndAnswersService.sCreateQuestionAndAnswers(validatedSchema.data, currentUserId)

        return res.status(resultSCreateQuestionAndAnswers.status).json({
            success: resultSCreateQuestionAndAnswers.success,
            message: resultSCreateQuestionAndAnswers.message,
            data: resultSCreateQuestionAndAnswers?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to create Question And Answers: ${error}`,
        })
    }
};

// region cUpdateQuestionAndAnswers
export const cUpdateQuestionAndAnswers = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Question_And_Answers_Update.safeParse(req.body)

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Question And Answers data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            })
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access)
        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            })
        }

        const resultSUpdateQuestionAndAnswers = await questionAndAnswersService.sUpdateQuestionAndAnswers(String(req.params.id), validatedSchema.data, currentUserId)

        return res.status(resultSUpdateQuestionAndAnswers.status).json({
            success: resultSUpdateQuestionAndAnswers.success,
            message: resultSUpdateQuestionAndAnswers.message,
            data: resultSUpdateQuestionAndAnswers?.data
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to update Question And Answers: ${error}`
        })
    }
}

// region cDeleteQuestionAndAnswers
export const cDeleteQuestionAndAnswers = async (req: Request, res: Response) => {
    try {
        const resultSDeleteQuestionAndAnswers = await questionAndAnswersService.sDeleteQuestionAndAnswers(String(req.params.id))

        return res.status(resultSDeleteQuestionAndAnswers.status).json({
            success: resultSDeleteQuestionAndAnswers.success,
            message: resultSDeleteQuestionAndAnswers.message,
            data: resultSDeleteQuestionAndAnswers?.data
        })

    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to delete Question And Answers: ${error}`
        })
    }
}

// region cGetQuestionAndAnswersOne
export const cGetQuestionAndAnswersOne = async (req: Request, res: Response) => {
    try {
        const resultSGetQuestionAndAnswersOne = await questionAndAnswersService.sGetQuestionAndAnswersOne(String(req.params.id))

        return res.status(resultSGetQuestionAndAnswersOne.status).json({
            success: resultSGetQuestionAndAnswersOne.success,
            message: resultSGetQuestionAndAnswersOne.message,
            data: resultSGetQuestionAndAnswersOne?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Question And Answers: ${error}`
        })
    }
};

// region cGetQuestionAndAnswersAll
export const cGetQuestionAndAnswersAll = async (req: Request, res: Response) => {
    try {
        const resultSGetQuestionAndAnswersAll = await questionAndAnswersService.sGetQuestionAndAnswersAll()

        return res.status(200).json({
            success: resultSGetQuestionAndAnswersAll.success,
            message: resultSGetQuestionAndAnswersAll.message,
            data: resultSGetQuestionAndAnswersAll?.data,
        })
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Question And Answers: ${error}`
        })
    }
}
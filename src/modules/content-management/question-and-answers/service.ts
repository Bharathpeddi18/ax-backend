import prisma from "../../../config/prisma.ts";
import type { T_Question_And_Answers_Create, T_Question_And_Answers_Update } from "./types.ts";

// region sCreateQuestionAndAnswers
export const sCreateQuestionAndAnswers = async (questionAndAnswersData: T_Question_And_Answers_Create, currentUserId: string) => {

    const dbResponse = await prisma.table_question_and_answers.create({
        data: {
            ...questionAndAnswersData,
            created_by: currentUserId,
            created_at: new Date(),
            modified_by: currentUserId,
            modified_at: new Date(),
        }
    })

    return {
        status: 201,
        success: true,
        message: 'Successfully created Question And Answers',
        data: dbResponse
    }
}

// region sUpdateQuestionAndAnswers
export const sUpdateQuestionAndAnswers = async (questionAndAnswersId: string, questionAndAnswersData: T_Question_And_Answers_Update, currentUserId: string) => {

    const dbResponse = await prisma.table_question_and_answers.update({
        data: {
            ...questionAndAnswersData,
            modified_by: currentUserId,
            modified_at: new Date(),
        },
        where: {
            id: questionAndAnswersId
        }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to update Question And Answers',
            data: dbResponse
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully updated Question And Answers',
        data: dbResponse
    }
}

// region sDeleteQuestionAndAnswers
export const sDeleteQuestionAndAnswers = async (questionAndAnswersId: string) => {

    const dbResponse = await prisma.table_question_and_answers.delete({
        where: { id: questionAndAnswersId }
    })

    if (!dbResponse) {
        return {
            status: 404,
            success: false,
            message: 'Failed to delete Question And Answers',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully deleted Question And Answers',
        data: dbResponse
    }
}

// region sGetQuestionAndAnswersOne
export const sGetQuestionAndAnswersOne = async (questionAndAnswersId: string) => {

    const dbResponse = await prisma.table_question_and_answers.findUnique({
        where: {
            id: questionAndAnswersId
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
            message: 'Failed to retrieve Question And Answers',
        }
    }

    return {
        status: 200,
        success: true,
        message: 'Successfully retrieved Question And Answers',
        data: dbResponse
    }
};

// region sGetQuestionAndAnswersAll
export const sGetQuestionAndAnswersAll = async () => {

    const dbResponse = await prisma.table_question_and_answers.findMany({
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
        message: 'Successfully retrieved Question And Answers',
        data: dbResponse
    }
};
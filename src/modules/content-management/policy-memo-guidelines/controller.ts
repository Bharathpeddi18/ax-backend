
import { Request, Response } from "express";
import {
    S_Policy_Memo_Guidelines_Create,
    S_Policy_Memo_Guidelines_Update
} from "./schema.ts";
import { getUserIdFromTokenAccess } from "../../../helpers/token.ts";
import {
    sCreatePolicyMemoGuidelines,
    sUpdatePolicyMemoGuidelines,
    sDeletePolicyMemoGuidelines,
    sGetPolicyMemoGuidelinesOne,
    sGetPolicyMemoGuidelinesAll
} from "./service.ts";


// region cCreatePolicyMemoGuidelines
export const cCreatePolicyMemoGuidelines = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Policy_Memo_Guidelines_Create.safeParse(req.body);

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Policy Memo Guidelines data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            });
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access);

        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            });
        }

        const resultSCreatePolicyMemoGuidelines = await sCreatePolicyMemoGuidelines(
            validatedSchema.data,
            currentUserId
        );

        return res.status(resultSCreatePolicyMemoGuidelines.status).json({
            success: resultSCreatePolicyMemoGuidelines.success,
            message: resultSCreatePolicyMemoGuidelines.message,
            data: resultSCreatePolicyMemoGuidelines?.data,
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to create Policy Memo Guidelines: ${error}`,
        });
    }
};


// region cUpdatePolicyMemoGuidelines
export const cUpdatePolicyMemoGuidelines = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Policy_Memo_Guidelines_Update.safeParse(req.body);

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Policy Memo Guidelines data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            });
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access);

        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            });
        }

        const resultSUpdatePolicyMemoGuidelines = await sUpdatePolicyMemoGuidelines(
            String(req.params.id),
            validatedSchema.data,
            currentUserId
        );

        return res.status(resultSUpdatePolicyMemoGuidelines.status).json({
            success: resultSUpdatePolicyMemoGuidelines.success,
            message: resultSUpdatePolicyMemoGuidelines.message,
            data: resultSUpdatePolicyMemoGuidelines?.data
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to update Policy Memo Guidelines: ${error}`
        });
    }
};


// region cDeletePolicyMemoGuidelines
export const cDeletePolicyMemoGuidelines = async (req: Request, res: Response) => {
    try {
        const resultSDeletePolicyMemoGuidelines = await sDeletePolicyMemoGuidelines(
            String(req.params.id)
        );

        return res.status(resultSDeletePolicyMemoGuidelines.status).json({
            success: resultSDeletePolicyMemoGuidelines.success,
            message: resultSDeletePolicyMemoGuidelines.message,
            data: resultSDeletePolicyMemoGuidelines?.data
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to delete Policy Memo Guidelines: ${error}`
        });
    }
};


// region cGetPolicyMemoGuidelinesOne
export const cGetPolicyMemoGuidelinesOne = async (req: Request, res: Response) => {
    try {
        const resultSGetPolicyMemoGuidelinesOne = await sGetPolicyMemoGuidelinesOne(
            String(req.params.id)
        );

        return res.status(resultSGetPolicyMemoGuidelinesOne.status).json({
            success: resultSGetPolicyMemoGuidelinesOne.success,
            message: resultSGetPolicyMemoGuidelinesOne.message,
            data: resultSGetPolicyMemoGuidelinesOne?.data,
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Policy Memo Guidelines: ${error}`
        });
    }
};


// region cGetPolicyMemoGuidelinesAll
export const cGetPolicyMemoGuidelinesAll = async (req: Request, res: Response) => {
    try {
        const resultSGetPolicyMemoGuidelinesAll = await sGetPolicyMemoGuidelinesAll();

        return res.status(resultSGetPolicyMemoGuidelinesAll.status).json({
            success: resultSGetPolicyMemoGuidelinesAll.success,
            message: resultSGetPolicyMemoGuidelinesAll.message,
            data: resultSGetPolicyMemoGuidelinesAll?.data,
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Policy Memo Guidelines: ${error}`
        });
    }
};
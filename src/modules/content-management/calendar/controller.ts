
import { Request, Response } from "express";
import { S_Calendar_Create, S_Calendar_Update } from "./schema.ts";
import { getUserIdFromTokenAccess } from "../../../helpers/token.ts";
import {
    sCreateCalendar,
    sUpdateCalendar,
    sDeleteCalendar,
    sGetCalendarOne,
    sGetCalendarAll
} from "./service.ts";


// region cCreateCalendar
export const cCreateCalendar = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Calendar_Create.safeParse(req.body);

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Calendar data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            });
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access);

        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            });
        }

        const resultSCreateCalendar = await sCreateCalendar(validatedSchema.data, currentUserId);

        return res.status(resultSCreateCalendar.status).json({
            success: resultSCreateCalendar.success,
            message: resultSCreateCalendar.message,
            data: resultSCreateCalendar?.data,
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to create Calendar: ${error}`,
        });
    }
};


// region cUpdateCalendar
export const cUpdateCalendar = async (req: Request, res: Response) => {
    try {
        const validatedSchema = S_Calendar_Update.safeParse(req.body);

        if (!validatedSchema.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid Calendar data: ${validatedSchema.error.issues.map(error => `${error.path}: ${error.message}`).join(',')}`,
            });
        }

        const currentUserId = getUserIdFromTokenAccess(req.cookies?.token_access);

        if (!currentUserId) {
            return res.status(400).json({
                success: false,
                message: `Invalid Current User data: ${currentUserId}`
            });
        }

        const resultSUpdateCalendar = await sUpdateCalendar(
            String(req.params.id),
            validatedSchema.data,
            currentUserId
        );

        return res.status(resultSUpdateCalendar.status).json({
            success: resultSUpdateCalendar.success,
            message: resultSUpdateCalendar.message,
            data: resultSUpdateCalendar?.data
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to update Calendar: ${error}`
        });
    }
};


// region cDeleteCalendar
export const cDeleteCalendar = async (req: Request, res: Response) => {
    try {
        const resultSDeleteCalendar = await sDeleteCalendar(String(req.params.id));

        return res.status(resultSDeleteCalendar.status).json({
            success: resultSDeleteCalendar.success,
            message: resultSDeleteCalendar.message,
            data: resultSDeleteCalendar?.data
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to delete Calendar: ${error}`
        });
    }
};


// region cGetCalendarOne
export const cGetCalendarOne = async (req: Request, res: Response) => {
    try {
        const resultSGetCalendarOne = await sGetCalendarOne(String(req.params.id));

        return res.status(resultSGetCalendarOne.status).json({
            success: resultSGetCalendarOne.success,
            message: resultSGetCalendarOne.message,
            data: resultSGetCalendarOne?.data,
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Calendar: ${error}`
        });
    }
};


// region cGetCalendarAll
export const cGetCalendarAll = async (req: Request, res: Response) => {
    try {
        const resultSGetCalendarAll = await sGetCalendarAll();

        return res.status(200).json({
            success: resultSGetCalendarAll.success,
            message: resultSGetCalendarAll.message,
            data: resultSGetCalendarAll?.data,
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Calendar: ${error}`
        });
    }
};

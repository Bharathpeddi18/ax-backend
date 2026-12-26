import { Request, Response } from "express";
import { sGetGroupAll } from "./service.ts";

// region cGetGroupAll
export const cGetGroupAll = async (req: Request, res: Response) => {
    try {
        const resultSGetGroupAll = await sGetGroupAll();

        return res.status(resultSGetGroupAll.status).json({
            success: resultSGetGroupAll.success,
            message: resultSGetGroupAll.message,
            data: resultSGetGroupAll?.data,
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Groups: ${error}`
        });
    }
};

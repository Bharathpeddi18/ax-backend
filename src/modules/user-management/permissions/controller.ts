import { Request, Response } from "express";
import { sGetPermissionAll } from "./service.ts";

// region cGetPermissionAll
export const cGetPermissionAll = async (req: Request, res: Response) => {
    try {
        const resultSGetPermissionAll = await sGetPermissionAll();

        return res.status(resultSGetPermissionAll.status).json({
            success: resultSGetPermissionAll.success,
            message: resultSGetPermissionAll.message,
            data: resultSGetPermissionAll?.data,
        });
    }
    catch (error: any) {
        return res.status(500).json({
            success: false,
            message: `Failed to retrieve Permissions: ${error}`
        });
    }
};

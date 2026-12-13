import { fileTypeFromBuffer } from "file-type";
import type { Request, Response, NextFunction } from "express";

export const validateFileContent = (allowedTypes: string[]) => {

    return async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {

        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "File is required"
                });
            }

            const detectedType = await fileTypeFromBuffer(
                req.file.buffer
            );

            if (
                !detectedType ||
                !allowedTypes.includes(detectedType.mime) ||
                detectedType.mime !== req.file.mimetype
            ) {
                return res.status(415).json({
                    success: false,
                    message: "Invalid or unsupported file content"
                });
            }

            next();

        } catch (error) {
            next(error);
        }
    };
};
import { NextFunction, Request, Response } from "express";
import { pipeline } from "node:stream/promises";
import { S_BlobParams } from "./schema.ts";
import * as blobService from "./service.ts";

// region cUploadBlob
export const cUploadBlob = async (req: Request, res: Response, next: NextFunction) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "File is required",
            });
        }

        const result = await blobService.sUploadBlob(req.file);

        return res.status(result.status).json({
            success: result.success,
            message: result.message,
            data: result.data,
        });
    } catch (error) {
        next(error);
    }
};

// region cDownloadBlob
export const cDownloadBlob = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const validatedParams = S_BlobParams.safeParse({
            blobName: req.params.blobName,
        });

        if (!validatedParams.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid blob request: ${validatedParams.error.issues.map((error) => `${error.path}: ${error.message}`).join(",")}`,
            });
        }

        const response = await blobService.sDownloadBlob(validatedParams.data.blobName);

        if (!response.readableStreamBody) {
            throw new Error("File stream unavailable");
        }

        res.setHeader(
            "Content-Type",
            response.contentType || "application/octet-stream"
        );

        res.setHeader(
            "Content-Disposition",
            "attachment"
        );

        if (response.contentLength !== undefined) {
            res.setHeader(
                "Content-Length",
                response.contentLength
            );
        }

        await pipeline(response.readableStreamBody, res);
    } catch (error: any) {
        if (error?.statusCode === 404) {
            return res.status(404).json({
                success: false,
                message: "File not found",
            });
        }
        next(error);
    }
};

// region cDeleteBlob
export const cDeleteBlob = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const validatedParams = S_BlobParams.safeParse({
            blobName: req.params.blobName,
        });

        if (!validatedParams.success) {
            return res.status(400).json({
                success: false,
                message: `Invalid blob request: ${validatedParams.error.issues.map((error) => `${error.path}: ${error.message}`).join(",")}`,
            });
        }

        const result = await blobService.sDeleteBlob(validatedParams.data.blobName);

        return res.status(result.status).json({
            success: result.success,
            message: result.message,
        });
    } catch (error) {
        next(error);
    }
};

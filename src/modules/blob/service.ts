import { randomUUID } from "node:crypto";
import { blobDelete, blobDownload, blobUpload } from "../../services/azure-blob.ts";

// region sUploadBlob
export const sUploadBlob = async (file: Express.Multer.File) => {
    const blobName = randomUUID();

    const response = await blobUpload(
        blobName,
        file.buffer,
        file.mimetype
    );

    return {
        status: 201,
        success: true,
        message: "File uploaded successfully",
        data: response,
    };
};

// region sDownloadBlob
export const sDownloadBlob = async (blobName: string) => {
    return blobDownload(blobName);
};

// region sDeleteBlob
export const sDeleteBlob = async (blobName: string) => {
    const isDeleted = await blobDelete(blobName);

    if (!isDeleted) {
        return {
            status: 404,
            success: false,
            message: "File not found",
        };
    }

    return {
        status: 200,
        success: true,
        message: "File deleted successfully",
    };
};

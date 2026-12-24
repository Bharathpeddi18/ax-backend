import { Router } from "express";
import { fileUpload } from "../../middlewares/file-upload.ts";
import { validateFileContent } from "../../middlewares/file-validation.ts";
import * as blobController from "./controller.ts";

const ALLOWED_BLOB_MIME_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
];

const uploadMiddleware = fileUpload(ALLOWED_BLOB_MIME_TYPES, 10).single("file");
const validateMiddleware = validateFileContent(ALLOWED_BLOB_MIME_TYPES);

const rBlob = Router();

rBlob.post(`/`, uploadMiddleware, validateMiddleware, blobController.cUploadBlob);
rBlob.get(`/:blobName`, blobController.cDownloadBlob);
rBlob.delete(`/:blobName`, blobController.cDeleteBlob);

export default rBlob;

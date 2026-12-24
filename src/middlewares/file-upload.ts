import multer from "multer"

export const fileUpload = ( allowedTypes: string[], maxSizeMB: number = 5) => {
    return multer({
        storage: multer.memoryStorage(),
        limits: {
            fileSize: maxSizeMB * 1024 * 1024,
            files: 1
        },
        fileFilter: (req, file, callback) => {
            if (allowedTypes.includes(file.mimetype)) {
                callback(null, true);
            } else {
                callback(new Error("Unsupported file type"));
            }
        }

    })
}
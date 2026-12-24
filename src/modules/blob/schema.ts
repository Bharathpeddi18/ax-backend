import { z } from "zod";

export const S_BlobParams = z.object({
    blobName: z.string().trim().min(1, "Blob name is required").max(1024),
});

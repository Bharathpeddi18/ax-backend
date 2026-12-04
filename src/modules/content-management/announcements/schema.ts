import { z } from "zod";

export const schemaAnnouncement = z.object({
    title: z.string().trim().min(1).max(255),
    description: z.string().trim().min(1),
    expiry_date: z.coerce.date(),
    is_archived: z.boolean(),
});
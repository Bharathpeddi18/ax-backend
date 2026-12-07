import { z } from "zod";

export const schemaAnnouncementCreate = z.object({
    title: z.string().trim().min(1).max(255),
    description: z.string().trim().min(1),
    expiry_date: z.coerce.date(),
    is_archived: z.boolean(),
    created_by: z.string().uuid(),
    modified_by: z.string().uuid(),
    created_at: z.coerce.date(),
    modified_at: z.coerce.date()
});

export const schemaAnnouncementUpdate = z.object({
    title: z.string().trim().min(1).max(255),
    description: z.string().trim().min(1),
    expiry_date: z.coerce.date(),
    is_archived: z.boolean(),
    modified_by: z.string().uuid(),
    modified_at: z.coerce.date()
});
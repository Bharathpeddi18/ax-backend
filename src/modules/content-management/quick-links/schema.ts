import { z } from "zod";

export const S_Quick_Links_Create = z.object({
    title: z.string().trim().min(1).max(255),
    url: z.string().trim().url(),
    is_archived: z.boolean(),
});

export const S_Quick_Links_Update = z.object({
    title: z.string().trim().min(1).max(255),
    url: z.string().trim().url(),
    is_archived: z.boolean(),
});
import { z } from "zod";

export const S_Knowledge_Articles_Create = z.object({
    title: z.string().trim().min(1).max(255),
    description: z.string().trim().min(1),
    is_archived: z.boolean(),
});

export const S_Knowledge_Articles_Update = z.object({
    title: z.string().trim().min(1).max(255),
    description: z.string().trim().min(1),
    is_archived: z.boolean(),
});
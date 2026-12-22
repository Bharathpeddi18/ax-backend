import { z } from "zod";

export const S_POC_Create = z.object({
    user_id: z.string().uuid(),
    description: z.string().trim().min(1),
    is_archived: z.boolean(),
});

export const S_POC_Update = z.object({
    user_id: z.string().uuid(),
    description: z.string().trim().min(1),
    is_archived: z.boolean(),
});
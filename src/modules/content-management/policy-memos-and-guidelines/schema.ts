
import { z } from "zod";

export const S_Policy_Memo_Guidelines_Create = z.object({
    title: z.string().trim().min(1).max(255),
    type: z.enum(["folder", "file"]),
    parent_id: z.string().uuid().nullable(),
    storage_key: z.string().trim().min(1).max(1000).nullable(),
    is_archived: z.boolean(),
});

export const S_Policy_Memo_Guidelines_Update = z.object({
    title: z.string().trim().min(1).max(255),
    type: z.enum(["folder", "file"]),
    parent_id: z.string().uuid().nullable(),
    storage_key: z.string().trim().min(1).max(1000).nullable(),
    is_archived: z.boolean(),
});

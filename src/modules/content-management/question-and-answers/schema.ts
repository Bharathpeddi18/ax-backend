import { z } from "zod";

export const S_Question_And_Answers_Create = z.object({
    question: z.string().trim().min(1),
    answer: z.string().trim().min(1),
    is_archived: z.boolean(),
});

export const S_Question_And_Answers_Update = z.object({
    question: z.string().trim().min(1),
    answer: z.string().trim().min(1),
    is_archived: z.boolean(),
});
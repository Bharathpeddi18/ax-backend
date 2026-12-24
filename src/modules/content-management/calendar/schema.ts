
import { z } from "zod";

export const S_Calendar_Create = z.object({
    title: z.string().trim().min(1).max(255),
    description: z.string().trim().min(1).max(255),
    type: z.enum([ "training", "meeting", "event", 'general' ]),
    start_date: z.coerce.date(),
    end_date: z.coerce.date(),
    is_all_day: z.boolean(),
    location: z.string().trim().max(255).min(1).max(255),
    // recurrence_rule: z.string().trim().max(1000)
})

export const S_Calendar_Update = z.object({
    title: z.string().trim().min(1).max(255),
    description: z.string().trim(),
    type: z.enum([ "training", "meeting", "event", 'general' ]),
    start_date: z.coerce.date(),
    end_date: z.coerce.date(),
    is_all_day: z.boolean(),
    location: z.string().trim().max(255),
    // recurrence_rule: z.string().trim().max(1000),
})

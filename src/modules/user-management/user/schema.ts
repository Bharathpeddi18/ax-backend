import z from 'zod'

export const S_UserCreate = z.object({
    first_name: z.string().trim().min(1).max(255),
    last_name: z.string().trim().min(1).max(255).optional(),
    gender: z.string().trim().min(1).max(20),
    email: z.email().trim().min(1).max(255).optional(),
    mobile_number: z.string().trim().regex(/^[6-9]\d{9}$/),
    photo_url: z.url().optional(),
    password: z.string().min(8).max(128),
    is_archived: z.boolean(),
    is_active: z.boolean(),
    group_id: z.string().uuid(),
    designation: z.string().trim().min(1).max(255),
});

export const S_UserUpdate = z.object({
    first_name: z.string().trim().min(1).max(255),
    last_name: z.string().trim().min(1).max(255).optional(),
    gender: z.string().trim().min(1).max(20),
    email: z.email().trim().min(1).max(255).optional(),
    mobile_number: z.string().trim().regex(/^[6-9]\d{9}$/),
    photo_url: z.url().optional(),
    password: z.string().min(8).max(128).optional(),
    is_archived: z.boolean(),
    is_active: z.boolean(),
    group_id: z.string().uuid(),
    designation: z.string().trim().min(1).max(255),
});

export const S_UserSearch = z.object({
    search: z.string().trim().min(3, 'Minimum of 3 characters required'),
    limit: z.coerce.number().int().min(1).max(50).default(10)
})
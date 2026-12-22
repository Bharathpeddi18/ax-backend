export const KEYS_CACHE = {
    ANNOUNCEMENTS: {
        ALL: 'announcements:all',
        BY_ID:(id:string) => `announcements:${id}`
    }
} as const
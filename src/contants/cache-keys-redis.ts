export const CACHE_KEYS = {
    ANNOUNCEMENTS: {
        ALL: 'announcements:all',
        BY_ID:(id:string) => `announcements:${id}`
    }
}
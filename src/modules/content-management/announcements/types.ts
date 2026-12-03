export interface I_Announcement {
    id: number
    title: string
    description: string
    expiry_date: Date
    is_archived: boolean
    created_by: string
    created_at: Date
    modified_by: string
    modified_at: Date
}

export type I_Announcement_Create = Omit<I_Announcement, 'id'>

export type I_Announcement_Update = Omit<I_Announcement, 'id' | 'created_by' | 'created_at'>
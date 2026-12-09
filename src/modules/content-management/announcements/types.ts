export interface I_Announcement {
    id: string
    title: string
    description: string
    expiry_date: Date
    is_archived: boolean
    created_by: string
    created_at: Date
    modified_by: string
    modified_at: Date
}

export type T_Announcement_Create = Omit<I_Announcement, 'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by'>
export type T_Announcement_Update = Omit<I_Announcement, 'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by'>
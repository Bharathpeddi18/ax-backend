export interface I_Quick_Links {
    id: string
    title: string
    url: string
    is_archived: boolean
    created_by: string
    created_at: Date
    modified_by: string
    modified_at: Date
}

export type T_Quick_Links_Create = Omit<
    I_Quick_Links,
    'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by'
>

export type T_Quick_Links_Update = Omit<
    I_Quick_Links,
    'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by'
>
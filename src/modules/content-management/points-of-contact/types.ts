export interface I_POC {
    id: string
    user_id: string
    description: string
    is_archived: boolean
    created_by: string
    created_at: Date
    modified_by: string
    modified_at: Date
}

export type T_POC_Create = Omit<
    I_POC,
    'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by'
>

export type T_POC_Update = Omit<
    I_POC,
    'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by'
>
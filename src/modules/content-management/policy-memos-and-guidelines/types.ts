
export interface I_Policy_Memo_Guidelines {
    id: string
    title: string
    type: 'file' | 'folder'
    parent_id: string | null
    storage_key: string | null
    is_archived: boolean
    created_by: string
    created_at: Date
    modified_by: string
    modified_at: Date
}

export type T_Policy_Memo_Guidelines_Create = Omit<
    I_Policy_Memo_Guidelines,
    'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by'
>

export type T_Policy_Memo_Guidelines_Update = Omit<
    I_Policy_Memo_Guidelines,
    'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by'
>

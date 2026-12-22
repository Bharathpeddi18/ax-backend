export interface I_Knowledge_Articles {
    id: string
    title: string
    description: string
    is_archived: boolean
    created_by: string
    created_at: Date
    modified_by: string
    modified_at: Date
}

export type T_Knowledge_Articles_Create = Omit< I_Knowledge_Articles, 'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by' >

export type T_Knowledge_Articles_Update = Omit< I_Knowledge_Articles, 'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by' >
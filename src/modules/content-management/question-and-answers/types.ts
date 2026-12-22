export interface I_Question_And_Answers {
    id: string
    question: string
    answer: string
    is_archived: boolean
    created_by: string
    created_at: Date
    modified_by: string
    modified_at: Date
}

export type T_Question_And_Answers_Create = Omit< I_Question_And_Answers, 'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by' >

export type T_Question_And_Answers_Update = Omit< I_Question_And_Answers, 'id' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by' >
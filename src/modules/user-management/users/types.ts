export interface I_User{
    id: string
    first_name: string
    last_name?: string | null
    gender: string
    email?: string | null
    designation: string
    mobile_number: string
    photo_url?: string | null
    password_hash: string

    is_active: boolean
    is_archived: boolean

    created_at: Date
    modified_at: Date
    created_by: string
    modified_by: string
    group_id: string,
}

export type T_UserCreate = {password: string} & Omit<I_User, 'id' | 'password_hash' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by'>

export type T_UserUpdate = {password?: string|null} & Omit<I_User, 'id' | 'password_hash' | 'created_at' | 'created_by' | 'modified_at' | 'modified_by'>

export type T_UserResponse = Omit<I_User, 'password_hash'>
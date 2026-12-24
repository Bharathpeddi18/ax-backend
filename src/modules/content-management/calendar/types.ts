
export interface I_Calendar {
    id: string
    title: string
    description: string
    type: "event" | "meeting" | "training" | 'general'
    start_date: Date
    end_date: Date
    is_all_day: boolean
    location: string
    // recurrence_rule: string
    created_by: string
    created_at: Date
    modified_by: string
    modified_at: Date
}

export type T_Calendar_Create = Omit<
    I_Calendar,
    | 'id'
    | 'created_at'
    | 'created_by'
    | 'modified_at'
    | 'modified_by'
>

export type T_Calendar_Update = Omit<
    I_Calendar,
    | 'id'
    | 'created_at'
    | 'created_by'
    | 'modified_at'
    | 'modified_by'
>
export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export type Database = {
    public: {
        Tables: {
            cars: {
                Row: {
                    created_at: string
                    description: string | null
                    id: string
                    image_url: string
                    mileage: string
                    name: string
                    price: string
                    year: string
                }
                Insert: {
                    created_at?: string
                    description?: string | null
                    id?: string
                    image_url: string
                    mileage: string
                    name: string
                    price: string
                    year: string
                }
                Update: {
                    created_at?: string
                    description?: string | null
                    id?: string
                    image_url?: string
                    mileage?: string
                    name?: string
                    price?: string
                    year?: string
                }
                Relationships: []
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}

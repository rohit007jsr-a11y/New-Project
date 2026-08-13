export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string
          email: string
          avatar_url: string | null
          phone: string | null
          country: string | null
          role: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name: string
          email: string
          avatar_url?: string | null
          phone?: string | null
          country?: string | null
          role?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          email?: string
          avatar_url?: string | null
          phone?: string | null
          country?: string | null
          role?: string
          created_at?: string
          updated_at?: string
        }
      }
      service_categories: {
        Row: {
          id: string
          name: string
          slug: string
          category: string
          short_description: string | null
          full_description: string | null
          target_customer: string | null
          features: string[]
          add_ons: string[]
          delivery_range: string | null
          starting_price: number
          icon_name: string | null
          is_active: boolean
          created_at: string
        }
        Insert: {
          id: string
          name: string
          slug: string
          category: string
          short_description?: string | null
          full_description?: string | null
          target_customer?: string | null
          features?: string[]
          add_ons?: string[]
          delivery_range?: string | null
          starting_price: number
          icon_name?: string | null
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          category?: string
          short_description?: string | null
          full_description?: string | null
          target_customer?: string | null
          features?: string[]
          add_ons?: string[]
          delivery_range?: string | null
          starting_price?: number
          icon_name?: string | null
          is_active?: boolean
          created_at?: string
        }
      }
      leads: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          company: string | null
          country: string | null
          service_id: string | null
          service_name: string | null
          budget_range: string | null
          desired_launch_date: string | null
          description: string
          attachment_url: string | null
          status: string
          assigned_to: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone?: string | null
          company?: string | null
          country?: string | null
          service_id?: string | null
          service_name?: string | null
          budget_range?: string | null
          desired_launch_date?: string | null
          description: string
          attachment_url?: string | null
          status?: string
          assigned_to?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string | null
          company?: string | null
          country?: string | null
          service_id?: string | null
          service_name?: string | null
          budget_range?: string | null
          desired_launch_date?: string | null
          description?: string
          attachment_url?: string | null
          status?: string
          assigned_to?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          client_id: string | null
          client_name: string | null
          client_email: string | null
          service_id: string | null
          service_name: string | null
          name: string
          description: string | null
          status: string
          progress: number
          start_date: string | null
          estimated_launch_date: string | null
          assigned_manager: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          client_id?: string | null
          client_name?: string | null
          client_email?: string | null
          service_id?: string | null
          service_name?: string | null
          name: string
          description?: string | null
          status?: string
          progress?: number
          start_date?: string | null
          estimated_launch_date?: string | null
          assigned_manager?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          client_id?: string | null
          client_name?: string | null
          client_email?: string | null
          service_id?: string | null
          service_name?: string | null
          name?: string
          description?: string | null
          status?: string
          progress?: number
          start_date?: string | null
          estimated_launch_date?: string | null
          assigned_manager?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      invoices: {
        Row: {
          id: string
          project_id: string
          project_name: string | null
          client_id: string | null
          client_name: string | null
          client_email: string | null
          invoice_number: string
          amount: number
          currency: string
          due_date: string | null
          status: string
          stripe_customer_id: string | null
          stripe_invoice_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          project_id: string
          project_name?: string | null
          client_id?: string | null
          client_name?: string | null
          client_email?: string | null
          invoice_number: string
          amount: number
          currency?: string
          due_date?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_invoice_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          project_name?: string | null
          client_id?: string | null
          client_name?: string | null
          client_email?: string | null
          invoice_number?: string
          amount?: number
          currency?: string
          due_date?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_invoice_id?: string | null
          created_at?: string
        }
      }
    }
  }
}

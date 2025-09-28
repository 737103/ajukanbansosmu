import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://whagnxoveqgadudxxxsw.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndoYWdueG92ZXFnYWR1ZHh4eHN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwMTY1MjcsImV4cCI6MjA3NDU5MjUyN30.cXq2pkuY8V10ymWrW9KjEL4M_S-J8EnwvXgkGQJfOGA'

// Log environment variables for debugging
console.log('Supabase URL:', supabaseUrl)
console.log('Supabase Anon Key:', supabaseAnonKey ? 'Set' : 'Not set')

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false
  },
  db: {
    schema: 'public'
  },
  global: {
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'apikey': supabaseAnonKey,
      'Authorization': `Bearer ${supabaseAnonKey}`
    }
  }
})

// Database types
export interface Database {
  public: {
    Tables: {
      warga_users: {
        Row: {
          id: string
          nik: string
          kk: string
          rt: string
          rw: string
          wa: string
          nama: string
          alamat: string
          password: string
          status: 'pending' | 'approved'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nik: string
          kk: string
          rt: string
          rw: string
          wa: string
          nama: string
          alamat: string
          password: string
          status?: 'pending' | 'approved'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nik?: string
          kk?: string
          rt?: string
          rw?: string
          wa?: string
          nama?: string
          alamat?: string
          password?: string
          status?: 'pending' | 'approved'
          created_at?: string
          updated_at?: string
        }
      }
      admin_users: {
        Row: {
          id: string
          username: string
          password: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          username: string
          password: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          username?: string
          password?: string
          created_at?: string
          updated_at?: string
        }
      }
      bansos_applications: {
        Row: {
          id: string
          nik: string
          nama: string
          kategori: string
          deskripsi: string
          ktp_data_url: string
          kk_data_url: string
          rumah_depan_data_url: string
          rumah_dalam_data_url: string
          selfie_data_url: string
          location: { lat: number; lng: number }
          status: 'diajukan' | 'diproses' | 'diterima' | 'ditolak'
          reject_reason?: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nik: string
          nama: string
          kategori: string
          deskripsi: string
          ktp_data_url: string
          kk_data_url: string
          rumah_depan_data_url: string
          rumah_dalam_data_url: string
          selfie_data_url: string
          location: { lat: number; lng: number }
          status?: 'diajukan' | 'diproses' | 'diterima' | 'ditolak'
          reject_reason?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nik?: string
          nama?: string
          kategori?: string
          deskripsi?: string
          ktp_data_url?: string
          kk_data_url?: string
          rumah_depan_data_url?: string
          rumah_dalam_data_url?: string
          selfie_data_url?: string
          location?: { lat: number; lng: number }
          status?: 'diajukan' | 'diproses' | 'diterima' | 'ditolak'
          reject_reason?: string
          created_at?: string
          updated_at?: string
        }
      }
      sanggahan_items: {
        Row: {
          id: string
          pengaju_nik: string
          target_nik: string
          alasan: string
          bukti_data_url: string
          status: 'pending' | 'diterima' | 'ditolak' | 'diproses'
          admin_response?: string
          admin_action_at?: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          pengaju_nik: string
          target_nik: string
          alasan: string
          bukti_data_url: string
          status?: 'pending' | 'diterima' | 'ditolak' | 'diproses'
          admin_response?: string
          admin_action_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          pengaju_nik?: string
          target_nik?: string
          alasan?: string
          bukti_data_url?: string
          status?: 'pending' | 'diterima' | 'ditolak' | 'diproses'
          admin_response?: string
          admin_action_at?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

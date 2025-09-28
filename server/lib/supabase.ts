import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://whagnxoveqgadudxxxsw.supabase.co'
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndoYWdueG92ZXFnYWR1ZHh4eHN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwMTY1MjcsImV4cCI6MjA3NDU5MjUyN30.cXq2pkuY8V10ymWrW9KjEL4M_S-J8EnwvXgkGQJfOGA'

// Use anon key for server-side operations (for now)
// For production, you should use the service role key
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

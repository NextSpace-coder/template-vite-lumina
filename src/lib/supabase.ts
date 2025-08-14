import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// Read from environment variables (browser-safe)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

if (!supabaseUrl || !supabaseAnonKey) {
  // Fail early in development to surface misconfiguration
  // Do not throw during production build preview to allow static preview.
  console.warn('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY')
}

// Lazily create Supabase client only when configuration is present
let cachedClient: SupabaseClient | null = null

export function getSupabaseClient(): SupabaseClient {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Supabase is not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment.'
    )
  }
  if (!cachedClient) {
    cachedClient = createClient(supabaseUrl, supabaseAnonKey)
  }
  return cachedClient
}

// Project prefix for table naming (optional)
const PROJECT_PREFIX = (import.meta.env.VITE_PROJECT_PREFIX as string | undefined) || ''

// Utility function to get prefixed table name
export function getTableName(tableName: string): string {
  return PROJECT_PREFIX ? `${PROJECT_PREFIX}_${tableName}` : tableName
}

export interface ContactForm {
  id: string;
  name: string;
  email: string;
  message: string;
  status: "new" | "read" | "replied";
  created_at: string;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  subscribed_at: string;
  is_active: boolean;
}

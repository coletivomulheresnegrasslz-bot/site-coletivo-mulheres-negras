import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLIC_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey)

// Cliente criado de forma segura: se as variáveis ainda não estiverem
// configuradas em algum ambiente, o site continua funcionando com fallback local.
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    })
  : null

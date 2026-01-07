import { createClient } from '@supabase/supabase-js'
import { createBrowserClient } from '@supabase/ssr'

export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_PUBLISHABLE_KEY!
)

export const supabasePKCE = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_PUBLISHABLE_KEY!,
  { auth: { flowType: 'pkce' } }
)

export const supabaseBrowserClient = createBrowserClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_PUBLISHABLE_KEY!
)
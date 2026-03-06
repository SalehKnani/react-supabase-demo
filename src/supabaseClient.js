import { createClient } from '@supabase/supabase-js'
/*
Before deploying, let’s make one important improvement: move your Supabase URL and key into environment variables. In 
Vite, only variables prefixed with VITE_ are exposed to client code via import.meta.env, and Supabase’s React guides use VITE_SUPABASE_URL and 
VITE_SUPABASE_PUBLISHABLE_KEY. */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY


export const supabase = createClient(supabaseUrl, supabaseKey)
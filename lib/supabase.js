import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://hkryahavdjfctulsnqsa.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_g_FBkH5Fnjummy6EaumR7g_d_nQK8_X";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

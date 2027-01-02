import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "./config";

/**
 * Cookie-free public Supabase client for public published content queries
 * and public enquiry submissions (enforced strictly by RLS).
 * Always instantiate per call — never share mutable request state.
 */
export function createPublicClient() {
  const { url, key } = getSupabasePublicConfig();
  return createSupabaseClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

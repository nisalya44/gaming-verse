import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Both values are public by design; row-level security protects the data.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** False when the deployment has no Supabase settings; the app then stays browser-only. */
export const accountsEnabled = Boolean(url && key);

let client: SupabaseClient | null = null;

/** Call from browser code only. */
export function getSupabase(): SupabaseClient | null {
  if (!url || !key) return null;
  return (client ??= createClient(url, key));
}

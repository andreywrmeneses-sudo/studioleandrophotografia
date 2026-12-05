import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
const KEY = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;

export * from "./photo-model";

export const supabaseConfigured = Boolean(URL && KEY);

let client: SupabaseClient | null = null;

/** Cliente único, criado só no navegador (o painel não depende de renderização no servidor). */
export function getSupabase(): SupabaseClient {
  if (!URL || !KEY)
    throw new Error(
      "Supabase não configurado (VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY).",
    );
  client ??= createClient(URL, KEY, { auth: { persistSession: true, autoRefreshToken: true } });
  return client;
}

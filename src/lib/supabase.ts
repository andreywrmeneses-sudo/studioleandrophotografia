import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
const KEY = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;

export const BUCKET = "fotos";

export type Section = "hero" | "esportes" | "eventos" | "maratonas" | "shows" | "melhores";

export type PhotoRow = {
  id: string;
  section: Section;
  title: string;
  caption: string | null;
  alt: string;
  path: string;
  category: string | null;
  focus: string | null;
  featured: boolean;
  sort_order: number;
  created_at: string;
};

export const SECTIONS: { id: Section; label: string }[] = [
  { id: "hero", label: "Abertura" },
  { id: "esportes", label: "Esportes" },
  { id: "eventos", label: "Eventos" },
  { id: "maratonas", label: "Maratonas" },
  { id: "shows", label: "Shows" },
  { id: "melhores", label: "Melhores do mês" },
];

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

export function photoUrl(path: string) {
  return `${URL}/storage/v1/object/public/${BUCKET}/${path}`;
}

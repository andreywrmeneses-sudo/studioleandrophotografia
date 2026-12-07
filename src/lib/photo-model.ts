/**
 * Modelo do banco de fotos (o mesmo do site anterior — mesma tabela `photos`
 * e o mesmo bucket `fotos` no Supabase). Sem bibliotecas: serve ao servidor
 * e ao painel.
 */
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

export const SECTIONS: { id: Section; label: string; hint: string }[] = [
  { id: "hero", label: "Abertura", hint: "Fotos que se alternam dentro da lente, no topo do site" },
  { id: "esportes", label: "Esportes", hint: "Especialidade Esportes e o portfólio" },
  { id: "eventos", label: "Eventos", hint: "Casamentos, aniversários e eventos — especialidade e portfólio" },
  { id: "maratonas", label: "Maratonas", hint: "Especialidade Maratonas e o portfólio" },
  { id: "shows", label: "Shows", hint: "Especialidade Shows e o portfólio" },
  { id: "melhores", label: "Melhores do mês", hint: "A seção de curadoria “Melhores fotos do mês”" },
];

export function supabaseUrl() {
  return process.env.VITE_SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
}

export function supabaseKey() {
  return process.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
}

export function publicPhotoUrl(base: string, path: string) {
  return `${base}/storage/v1/object/public/${BUCKET}/${path}`;
}

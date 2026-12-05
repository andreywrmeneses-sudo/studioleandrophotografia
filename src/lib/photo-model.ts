/**
 * Modelo das fotos (tipos, seções e endereço público das imagens).
 * Sem nenhuma biblioteca: pode ser usado pelo site público no servidor
 * sem carregar o cliente do Supabase, que só o painel /admin precisa.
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

export const SECTIONS: { id: Section; label: string }[] = [
  { id: "hero", label: "Abertura" },
  { id: "esportes", label: "Esportes" },
  { id: "eventos", label: "Eventos" },
  { id: "maratonas", label: "Maratonas" },
  { id: "shows", label: "Shows" },
  { id: "melhores", label: "Melhores do mês" },
];

export function photoUrl(path: string) {
  return `${import.meta.env["VITE_SUPABASE_URL"] as string}/storage/v1/object/public/${BUCKET}/${path}`;
}

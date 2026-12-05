import {
  bestOfMonthPhotos,
  beyondPhotos,
  eventsPhotos,
  heroSlides,
  showsPhotos,
  sportsPhotos,
  type Photo,
} from "@/data/photos";
import { photoUrl, SECTIONS, type PhotoRow, type Section } from "@/lib/photo-model";

export type SitePhotos = Record<Section, Photo[]>;

const CATEGORY: Record<Section, string> = {
  hero: "Portfólio",
  esportes: "Esportes",
  eventos: "Eventos",
  maratonas: "Maratona",
  shows: "Shows",
  melhores: "Destaque",
};

/** Fotos que já estavam no site: usadas se o banco estiver fora do ar ou uma seção ficar vazia. */
export function fallbackPhotos(): SitePhotos {
  return {
    hero: heroSlides,
    esportes: sportsPhotos,
    eventos: eventsPhotos,
    maratonas: beyondPhotos,
    shows: showsPhotos,
    melhores: bestOfMonthPhotos,
  };
}

function toPhoto(row: PhotoRow): Photo {
  const photo: Photo = {
    id: row.id,
    src: photoUrl(row.path),
    alt: row.alt || row.title || "Fotografia do Studio Leandro Photografia",
    category: row.category || CATEGORY[row.section],
    title: row.title,
    featured: row.featured,
  };
  if (row.caption) photo.caption = row.caption;
  if (row.focus) photo.focus = row.focus;
  return photo;
}

/**
 * Busca as fotos publicadas no Supabase (leitura pública, protegida por RLS).
 * Roda no servidor a cada visita e no navegador em navegações internas.
 * Qualquer falha cai nas fotos de reserva, para o site nunca ficar em branco.
 */
export async function loadSitePhotos(): Promise<SitePhotos> {
  const fallback = fallbackPhotos();
  const url = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
  const key = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined;
  if (!url || !key) return fallback;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 4000);
  try {
    const res = await fetch(`${url}/rest/v1/photos?select=*&order=sort_order.asc,created_at.asc`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = (await res.json()) as PhotoRow[];

    const result = { ...fallback };
    for (const { id } of SECTIONS) {
      const list = rows.filter((r) => r.section === id).map(toPhoto);
      if (list.length > 0) result[id] = list;
    }
    return result;
  } catch (e) {
    console.error("[fotos] usando fotos de reserva:", e instanceof Error ? e.message : e);
    return fallback;
  } finally {
    clearTimeout(timer);
  }
}

import "server-only";

import { photo as localPhoto, type PhotoSlug } from "@/data/photos";
import { publicPhotoUrl, SECTIONS, supabaseKey, supabaseUrl, type PhotoRow, type Section } from "@/lib/photo-model";

/** Foto pronta para o site — venha do banco (Supabase) ou das fotos de reserva. */
/** WebP: largura e altura lidas dos primeiros bytes (VP8, VP8L ou VP8X). */
function webpSize(b: Uint8Array): { w: number; h: number } | null {
  const tag = (o: number) => String.fromCharCode(b[o], b[o + 1], b[o + 2], b[o + 3]);
  if (b.length < 30 || tag(0) !== "RIFF" || tag(8) !== "WEBP") return null;
  const kind = tag(12);
  if (kind === "VP8 ") return { w: (b[26] | (b[27] << 8)) & 0x3fff, h: (b[28] | (b[29] << 8)) & 0x3fff };
  if (kind === "VP8L") {
    const bits = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24);
    return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (kind === "VP8X") return { w: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)), h: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)) };
  return null;
}

/* o caminho de cada foto é único (uuid) e nunca muda: o tamanho fica guardado em memória */
const sizeCache = new Map<string, { w: number; h: number } | null>();

async function probeSize(url: string): Promise<{ w: number; h: number } | null> {
  if (sizeCache.has(url)) return sizeCache.get(url) ?? null;
  try {
    const res = await fetch(url, { headers: { Range: "bytes=0-63" }, signal: AbortSignal.timeout(3000), cache: "no-store" });
    const size = res.ok || res.status === 206 ? webpSize(new Uint8Array(await res.arrayBuffer())) : null;
    sizeCache.set(url, size);
    return size;
  } catch {
    return null; // não guarda a falha: tenta de novo na próxima
  }
}

export interface SitePhoto {
  id: string;
  src: string;
  width?: number;
  height?: number;
  blur?: string;
  alt: string;
  title: string;
  category: string;
  caption?: string;
  focus?: string;
  featured?: boolean;
}

export type SitePhotos = Record<Section, SitePhoto[]>;

const CATEGORY: Record<Section, string> = {
  hero: "Portfólio",
  esportes: "Esportes",
  eventos: "Eventos",
  maratonas: "Maratonas",
  shows: "Shows",
  melhores: "Destaque",
};

const local = (slug: PhotoSlug, title: string, alt: string, category: string, focus?: string): SitePhoto => {
  const p = localPhoto(slug);
  return { id: `local-${slug}`, src: p.src, width: p.width, height: p.height, blur: p.blur, alt, title, category, focus };
};

/** Reserva: usada se o banco estiver fora do ar ou uma seção ficar vazia. */
export function fallbackPhotos(): SitePhotos {
  return {
    hero: [],
    esportes: [
      local("corrida-alegria", "A alegria da chegada!", "Corredor comemora a chegada com os braços abertos", "Esportes", "50% 25%"),
      local("corrida-ritmo", "Ritmo!", "Corredor em ritmo forte na avenida", "Esportes"),
      local("corrida-esforco", "Esforço!", "Atleta no meio da prova de rua", "Esportes"),
      local("corrida-superacao", "Superação!", "Corredora sorri durante a prova", "Esportes"),
      local("corrida-celebracao", "Celebração!", "Amigas comemoram depois da corrida", "Esportes"),
    ],
    eventos: [
      local("casamento-entrada", "O primeiro abraço!", "Noivos se abraçam diante dos convidados", "Casamento", "50% 30%"),
      local("casamento-aliancas", "As alianças!", "Noivos mostram as alianças", "Casamento", "50% 25%"),
      local("casamento-familia", "Família!", "Pai abraça o noivo enquanto a noiva sorri", "Casamento"),
      local("casamento-noiva", "A chegada!", "Noiva com buquê de flores brancas", "Casamento", "50% 25%"),
      local("casamento-aplausos", "Alegria!", "Noivos aplaudem durante a cerimônia", "Casamento"),
    ],
    maratonas: [
      local("maratona-medalhas", "Medalhas conquistadas!", "Corredoras exibem as medalhas", "Maratona"),
      local("maratona-chegada", "A chegada!", "Atleta cruza a linha de chegada", "Maratona"),
      local("maratona-bracos", "Braços para o alto!", "Corredores com os braços para o alto", "Maratona"),
      local("maratona-podio", "Pódio!", "Atleta no pódio da prova", "Maratona"),
      local("maratona-juntos", "Juntos na linha de chegada!", "Dupla de corredores com as medalhas", "Maratona"),
    ],
    shows: [
      local("show-turma", "Entre amigos!", "Turma de amigos reunida na festa", "Shows"),
      local("show-noite", "Luzes da festa!", "Público sob as luzes vermelhas de um show", "Shows", "50% 30%"),
      local("show-casal", "Momento a dois!", "Casal posa junto na noite de festa", "Shows", "50% 30%"),
      local("show-amigos", "Cumplicidade!", "Amigos abraçados no show", "Shows", "50% 30%"),
    ],
    melhores: [
      local("corrida-alegria", "A alegria da chegada!", "Corredor comemora a chegada", "Esportes", "50% 25%"),
      local("casamento-entrada", "O primeiro abraço!", "Noivos se abraçam", "Casamento", "50% 30%"),
      local("maratona-medalhas", "Medalhas conquistadas!", "Corredoras com as medalhas", "Maratona"),
      local("show-noite", "Luzes da festa!", "Show à noite", "Shows", "50% 30%"),
      local("casamento-aliancas", "As alianças!", "Noivos mostram as alianças", "Casamento", "50% 25%"),
      local("maratona-chegada", "A chegada!", "Atleta cruza a linha de chegada", "Maratona"),
    ],
  };
}

async function toPhoto(base: string, row: PhotoRow): Promise<SitePhoto> {
  const src = publicPhotoUrl(base, row.path);
  const size = await probeSize(src);
  return {
    id: row.id,
    src,
    width: size?.w,
    height: size?.h,
    alt: row.alt || row.title || "Fotografia do Studio Leandro Photografia",
    title: row.title,
    category: row.category || CATEGORY[row.section],
    caption: row.caption ?? undefined,
    focus: row.focus ?? undefined,
    featured: row.featured,
  };
}

/**
 * Busca as fotos publicadas no Supabase (leitura pública, protegida por RLS).
 * A página é regenerada a cada minuto — e na hora, quando o painel salva algo.
 * Qualquer falha cai nas fotos de reserva: o site nunca fica em branco.
 */
export async function loadSitePhotos(): Promise<SitePhotos> {
  const fallback = fallbackPhotos();
  const url = supabaseUrl();
  const key = supabaseKey();
  if (!url || !key) return fallback;

  try {
    const res = await fetch(`${url}/rest/v1/photos?select=*&order=sort_order.asc,created_at.asc`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 60, tags: ["photos"] },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = (await res.json()) as PhotoRow[];

    const result = { ...fallback };
    for (const { id } of SECTIONS) {
      const list = await Promise.all(rows.filter((r) => r.section === id).map((r) => toPhoto(url, r)));
      if (list.length > 0) result[id] = list;
    }
    return result;
  } catch (e) {
    console.error("[fotos] usando fotos de reserva:", e instanceof Error ? e.message : e);
    return fallback;
  }
}

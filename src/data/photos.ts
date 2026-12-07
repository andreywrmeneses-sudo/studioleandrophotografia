import generated from "./photos.generated.json";

export interface PhotoData {
  src: string;
  width: number;
  height: number;
  blur: string;
}

type Generated = typeof generated;
export type PhotoSlug = Exclude<keyof Generated, "__logo">;

export const PHOTOS = generated as Record<keyof Generated, PhotoData>;
export const LOGO = PHOTOS.__logo;

export function photo(slug: PhotoSlug): PhotoData {
  return PHOTOS[slug];
}

export type Category = "casamentos" | "ensaios" | "esportes" | "shows";

export interface GalleryItem {
  slug: PhotoSlug;
  alt: string;
  category: Category;
  /** enquadramento (CSS object-position) */
  focus?: string;
}

/** Portfólio — somente trabalhos reais do Leandro (Instagram + banco de fotos). */
export const GALLERY: GalleryItem[] = [
  { slug: "casamento-aliancas", alt: "Noivos mostram as alianças logo após o casamento civil", category: "casamentos", focus: "50% 40%" },
  { slug: "gestante-praia", alt: "Gestante em vestido branco na praia, mão na barriga", category: "ensaios" },
  { slug: "corrida-alegria", alt: "Corredor comemora a chegada com os braços abertos", category: "esportes", focus: "50% 30%" },
  { slug: "show-noite", alt: "Público sob as luzes vermelhas de um show à noite", category: "shows", focus: "50% 35%" },
  { slug: "casamento-familia", alt: "Pai abraça o noivo enquanto a noiva sorri", category: "casamentos" },
  { slug: "cha-revelacao-fumaca", alt: "Casal se abraça no chá revelação com fumaça azul na praia", category: "ensaios" },
  { slug: "maratona-medalhas", alt: "Corredoras exibem as medalhas debaixo do banho de mangueira", category: "esportes" },
  { slug: "casamento-noiva", alt: "Noiva com buquê de flores brancas na escadaria", category: "casamentos", focus: "50% 30%" },
  { slug: "gestante-casal", alt: "Casal abraçado na praia em ensaio de gestante", category: "ensaios" },
  { slug: "show-casal", alt: "Casal posa junto na noite de festa", category: "shows", focus: "50% 30%" },
  { slug: "maratona-chegada", alt: "Atleta cruza a linha de chegada molhada pela torcida", category: "esportes" },
  { slug: "casamento-aplausos", alt: "Noivos aplaudem durante a cerimônia", category: "casamentos" },
  { slug: "cha-revelacao-beijo", alt: "Casal se beija ao lado dos blocos BABY no chá revelação", category: "ensaios" },
  { slug: "corrida-superacao", alt: "Corredora de verde sorri no meio da prova", category: "esportes" },
  { slug: "casamento-abraco", alt: "Noivos se abraçam diante dos convidados", category: "casamentos" },
  { slug: "show-amigos", alt: "Amigos abraçados no show", category: "shows", focus: "50% 30%" },
  { slug: "gestante-sorriso", alt: "Casal sorri para a câmera em ensaio de gestante na praia", category: "ensaios" },
  { slug: "maratona-bracos", alt: "Corredores com os braços para o alto ao fim da prova", category: "esportes" },
  { slug: "casamento-casal", alt: "Noivos sorrindo juntos, ela com o buquê", category: "casamentos" },
  { slug: "ensaio-praia-danca", alt: "Casal dança à beira-mar em São Luís", category: "ensaios" },
  { slug: "corrida-ritmo", alt: "Corredor em ritmo forte na avenida", category: "esportes" },
  { slug: "show-turma", alt: "Turma de amigos reunida na festa", category: "shows" },
  { slug: "gestante-detalhe", alt: "Detalhe das mãos do casal sobre a barriga da gestante", category: "ensaios" },
  { slug: "maratona-juntos", alt: "Dupla de corredores com as medalhas", category: "esportes" },
];

export const CATEGORY_LABEL: Record<Category, string> = {
  casamentos: "Casamentos",
  ensaios: "Ensaios",
  esportes: "Esportes",
  shows: "Shows",
};

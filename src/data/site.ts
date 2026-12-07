import type { Section } from "@/lib/photo-model";

import type { PhotoSlug } from "./photos";

/** Dados oficiais do studio (os mesmos do site atual e do Instagram). */
export const CONTACT = {
  whatsappDigits: "5598970173271",
  whatsappLabel: "+55 98 7017-3271",
  email: "studioleandrophotografia@gmail.com",
  address: "Avenida dos Franceses, nº 4 — Santo Antônio, São Luís – MA, 65036-284",
  city: "São Luís – MA e toda a região",
  instagram: [
    { handle: "@studioleandrophotografia", url: "https://www.instagram.com/studioleandrophotografia/", label: "Studio · ensaios e casamentos" },
    { handle: "@lleandrofotos", url: "https://www.instagram.com/lleandrofotos/", label: "Esportes · shows · corporativo" },
  ],
  hours: [
    { days: "Terça a sexta", time: "08h às 19h" },
    { days: "Domingo", time: "10h às 19h" },
  ],
};

export function whatsappUrl(text = "Olá, Leandro! Vim pelo site e quero saber sobre um ensaio.") {
  return `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Studio", href: "#studio" },
  { label: "Contato", href: "#contato" },
];

export interface Service {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  items: string[];
  /** seção do painel que alimenta as fotos (sem seção = fotos fixas do Instagram) */
  source?: Section;
  /** quantas fotos mostrar no quadro (o celular usa a primeira) */
  take: number;
  /** fotos fixas / reserva */
  fallback: PhotoSlug[];
  focus?: string[];
  /** frase pronta para o WhatsApp */
  ask: string;
}

/** Especialidades — os textos do site anterior + os ensaios do Instagram. */
export const SERVICES: Service[] = [
  {
    id: "esportes",
    index: "01",
    eyebrow: "Fotografia esportiva",
    title: "Esporte em",
    accent: "movimento.",
    text: "Cada segundo importa. Cada movimento conta. Registramos a intensidade do esporte em imagens que preservam a emoção de cada momento.",
    items: ["Corridas de rua", "Equipes e campeonatos", "Cobertura completa"],
    source: "esportes",
    take: 3,
    fallback: ["corrida-alegria", "corrida-ritmo", "corrida-superacao"],
    ask: "Olá, Leandro! Quero cobertura fotográfica para um evento esportivo.",
  },
  {
    id: "eventos",
    index: "02",
    eyebrow: "Eventos e celebrações",
    title: "Histórias que acontecem",
    accent: "uma vez.",
    text: "Casamentos, aniversários, celebrações e eventos sociais registrados com elegância, intimidade e respeito pelo que acontece de verdade. Memórias para sempre.",
    items: ["Casamento civil", "Aniversários", "Eventos sociais"],
    source: "eventos",
    take: 2,
    fallback: ["casamento-aliancas", "casamento-casal"],
    focus: ["50% 22%", "50% 30%"],
    ask: "Olá, Leandro! Quero um orçamento para casamento / evento.",
  },
  {
    id: "ensaios",
    index: "03",
    eyebrow: "Studio e luz natural",
    title: "Ensaios na",
    accent: "luz natural.",
    text: "Gestante, casal, família. A praia de São Luís no fim de tarde, sem pose forçada — só vocês, do jeito que são.",
    items: ["Gestante e casal", "Família", "Praia ou studio"],
    take: 2,
    fallback: ["gestante-casal", "gestante-praia"],
    focus: ["50% 30%", "50% 35%"],
    ask: "Olá, Leandro! Quero agendar um ensaio na luz natural.",
  },
  {
    id: "celebracoes",
    index: "04",
    eyebrow: "Chá revelação",
    title: "Segundos que valem",
    accent: "para sempre.",
    text: "A fumaça colorida, o grito, o abraço que vem logo depois. Chá revelação, aniversários e festas em família.",
    items: ["Chá revelação", "Aniversários", "Festas em família"],
    take: 2,
    fallback: ["cha-revelacao-fumaca", "cha-revelacao-beijo"],
    focus: ["50% 30%", "50% 45%"],
    ask: "Olá, Leandro! Quero fotos para um chá revelação / aniversário.",
  },
  {
    id: "maratonas",
    index: "05",
    eyebrow: "Fotos de maratonas",
    title: "Cada esforço",
    accent: "valeu a pena.",
    text: "Na maratona, a fotografia é o troféu que fica. Ela guarda o suor do percurso, o alívio da linha de chegada e a medalha erguida — a prova de que cada treino teve sentido.",
    items: ["Largada e percurso", "Linha de chegada", "Pódio e medalhas"],
    source: "maratonas",
    take: 3,
    fallback: ["maratona-medalhas", "maratona-chegada", "maratona-bracos"],
    ask: "Olá, Leandro! Quero fotos para uma maratona / corrida.",
  },
  {
    id: "shows",
    index: "06",
    eyebrow: "Shows e festas",
    title: "A energia do show,",
    accent: "eternizada.",
    text: "Luzes, música e emoção coletiva. Registramos os melhores momentos de shows e festas — a alegria do público, os encontros e a atmosfera que só quem estava lá viveu.",
    items: ["Shows e festas", "Eventos corporativos", "Formaturas"],
    source: "shows",
    take: 2,
    fallback: ["show-turma", "show-noite"],
    focus: ["50% 40%", "50% 30%"],
    ask: "Olá, Leandro! Quero cobertura fotográfica para um show/evento.",
  },
];

export const PROCESS = [
  { k: "01", title: "A conversa", text: "Você chama no WhatsApp, conta a ideia e a data. A gente entende o que importa para você." },
  { k: "02", title: "O plano", text: "Local, horário da melhor luz, roupas e roteiro. Tudo combinado antes, sem surpresa." },
  { k: "03", title: "O dia", text: "Direção leve e cuidadosa. Você vive o momento; a câmera faz o resto." },
  { k: "04", title: "A entrega", text: "Fotos selecionadas e tratadas uma a uma, prontas para guardar, imprimir e compartilhar." },
];

export const MARQUEE_WORDS = ["Esportes", "Casamentos", "Maratonas", "Shows", "Eventos", "Retratos", "Celebrações"];

export const TESTIMONIALS = [
  { quote: "Sentimos que o dia foi contado exatamente como ele aconteceu.", context: "Casamento" },
  { quote: "Fotos que realmente conseguiram transmitir a energia daquele momento.", context: "Cobertura esportiva" },
  { quote: "As fotos guardaram detalhes que a gente nem percebeu na hora.", context: "Aniversário" },
  { quote: "Cada detalhe ficou incrível. O resultado superou minhas expectativas.", context: "Campeonato" },
  { quote: "Discrição total durante a festa e um resultado impecável.", context: "Evento social" },
  { quote: "Profissionalismo do início ao fim.", context: "Equipe esportiva" },
];

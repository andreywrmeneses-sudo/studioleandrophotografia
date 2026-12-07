import { Reveals } from "@/components/effects/Reveals";
import { Fab } from "@/components/layout/Fab";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Intro, ScrollProgress } from "@/components/layout/Intro";
import { About } from "@/components/sections/About";
import { BestOfMonth } from "@/components/sections/BestOfMonth";
import { Contact } from "@/components/sections/Contact";
import { Heroic, InstagramStrip, WordsBand } from "@/components/sections/Extras";
import { Gallery, type GalleryEntry } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Process } from "@/components/sections/Process";
import { Services, type ServiceScene } from "@/components/sections/Services";
import { Studio } from "@/components/sections/Studio";
import { Voices } from "@/components/sections/Voices";
import { GALLERY, photo } from "@/data/photos";
import { CONTACT, SERVICES } from "@/data/site";
import { loadSitePhotos, type SitePhoto, type SitePhotos } from "@/lib/site-photos";

/* as fotos do painel aparecem em até 1 minuto (e na hora, quando o painel salva) */
export const revalidate = 60;

const asSite = (slug: Parameters<typeof photo>[0], alt: string, title: string, category: string, focus?: string): SitePhoto => {
  const p = photo(slug);
  return { id: `local-${slug}`, src: p.src, width: p.width, height: p.height, blur: p.blur, alt, title, category, focus };
};

function scenes(p: SitePhotos): ServiceScene[] {
  return SERVICES.map((s) => {
    const fromPanel = s.source ? p[s.source].slice(0, s.take) : [];
    const media =
      fromPanel.length > 0
        ? fromPanel
        : s.fallback.slice(0, s.take).map((slug, i) => asSite(slug, "", s.title, s.eyebrow, s.focus?.[i]));
    return { ...s, media };
  });
}

function gallery(p: SitePhotos): GalleryEntry[] {
  const ensaios = GALLERY.filter((g) => g.category === "ensaios").map((g) => ({
    photo: asSite(g.slug, g.alt, "", "Ensaios", g.focus),
    group: "ensaios" as const,
  }));
  const lists: GalleryEntry[][] = [
    p.eventos.map((photo) => ({ photo, group: "eventos" as const })),
    ensaios,
    p.esportes.map((photo) => ({ photo, group: "esportes" as const })),
    p.maratonas.map((photo) => ({ photo, group: "maratonas" as const })),
    p.shows.map((photo) => ({ photo, group: "shows" as const })),
  ];
  // intercala as categorias (uma de cada por vez) para o mosaico ficar variado
  const out: GalleryEntry[] = [];
  for (let i = 0; lists.some((l) => l[i]); i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

/** Faixa do Instagram: uma foto de cada seção por vez (como no site anterior). */
function instagram(p: SitePhotos): SitePhoto[] {
  const lists = [p.esportes, p.shows, p.maratonas, p.eventos];
  const out: SitePhoto[] = [];
  for (let i = 0; out.length < 12 && i < 6; i++) for (const l of lists) if (l[i] && out.length < 12) out.push(l[i]);
  return out;
}

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  additionalType: "https://schema.org/ProfessionalService",
  name: "Studio Leandro Photografia",
  description: "Fotografia com luz natural em São Luís – MA: casamentos, ensaios, aniversários, esportes, maratonas, shows e eventos.",
  url: "https://studioleandrophotografia.com.br",
  image: "https://studioleandrophotografia.com.br/photos/ensaio-praia-danca.webp",
  telephone: "+5598970173271",
  email: CONTACT.email,
  sameAs: CONTACT.instagram.map((i) => i.url),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avenida dos Franceses, Nº 4, Bairro Santo Antônio",
    addressLocality: "São Luís",
    addressRegion: "MA",
    postalCode: "65036-284",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday"], opens: "10:00", closes: "19:00" },
  ],
};

export default async function HomePage() {
  const photos = await loadSitePhotos();

  return (
    <>
      <Intro />
      <ScrollProgress />
      <Header />
      <main>
        <Hero slides={photos.hero} />
        <Manifesto />
        <WordsBand />
        <Services scenes={scenes(photos)} />
        <Heroic />
        <Gallery entries={gallery(photos)} />
        <BestOfMonth photos={photos.melhores} />
        <Process />
        <About />
        <Voices />
        <Studio />
        <InstagramStrip photos={instagram(photos)} />
        <Contact />
      </main>
      <Footer />
      <Fab />
      <Reveals />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
    </>
  );
}

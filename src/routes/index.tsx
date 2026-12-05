import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Intro } from "@/components/Intro";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ServicesStrip } from "@/components/ServicesStrip";
import { SectionHeader } from "@/components/SectionHeader";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import { Testimonials } from "@/components/Testimonials";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { PhotoTile } from "@/components/PhotoTile";
import { Lightbox } from "@/components/Lightbox";
import { StudioLocation } from "@/components/StudioLocation";
import { ContactForm } from "@/components/ContactForm";
import { ContactChannels } from "@/components/ContactChannels";
import { FloatingButtons } from "@/components/FloatingButtons";
import { ScrollProgress } from "@/components/ScrollProgress";
import { InstagramStrip } from "@/components/InstagramStrip";
import { Marquee } from "@/components/Marquee";
import { RotatingBadge } from "@/components/RotatingBadge";
import { Footer } from "@/components/Footer";
import { Reveal, RevealImage, SplitText } from "@/components/Reveal";
import { Parallax } from "@/components/Parallax";
import leandroPhoto from "@/assets/leandro.webp";
import { CONTACT, editorialPhoto, type Photo } from "@/data/photos";
import { loadSitePhotos, type SitePhotos } from "@/lib/site-photos";

const TITLE = "Studio Leandro Photografia | Fotografia Profissional";
const DESCRIPTION =
  "Studio Leandro Photografia — fotografia profissional para esportes, eventos, casamentos e momentos que merecem ser eternizados.";

export const Route = createFileRoute("/")({
  component: Index,
  // busca as fotos no Supabase a cada visita; se falhar, usa as fotos de reserva
  loader: () => loadSitePhotos(),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          additionalType: "https://schema.org/ProfessionalService",
          name: "Studio Leandro Photografia",
          description: DESCRIPTION,
          telephone: "+5598970173271",
          email: CONTACT.email,
          sameAs: [CONTACT.instagram],
          address: {
            "@type": "PostalAddress",
            streetAddress: "Avenida dos Franceses, Nº 4, Bairro Santo Antônio",
            addressLocality: "São Luís",
            addressRegion: "MA",
            postalCode: "65036-284",
            addressCountry: "BR",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "08:00",
              closes: "19:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Sunday"],
              opens: "10:00",
              closes: "19:00",
            },
          ],
        }),
      },
    ],
  }),
});

const TESTIMONIALS = [
  {
    quote: "Fotos que realmente conseguiram transmitir a energia daquele momento.",
    context: "Cobertura esportiva",
  },
  {
    quote: "Sentimos que o dia foi contado exatamente como ele aconteceu.",
    context: "Casamento",
  },
  {
    quote: "Cada detalhe ficou incrível. O resultado superou minhas expectativas.",
    context: "Campeonato",
  },
  {
    quote: "As fotos guardaram detalhes que a gente nem percebeu na hora.",
    context: "Aniversário",
  },
  {
    quote: "Profissionalismo do início ao fim.",
    context: "Equipe esportiva",
  },
  {
    quote: "Discrição total durante a festa e um resultado impecável.",
    context: "Evento social",
  },
];

const MARQUEE_WORDS = [
  "Esportes",
  "Casamentos",
  "Maratonas",
  "Shows",
  "Eventos",
  "Retratos",
  "Celebrações",
];

/** Recuo à esquerda alinhado ao container, para carrosséis que "sangram" à direita */
const BLEED = "pl-5 sm:pl-8 lg:pl-[max(2rem,calc((100vw-1440px)/2+2rem))]";

function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-8 ${className}`}>{children}</div>
  );
}

/* ---------------------------------------------------------------- */

function About() {
  return (
    <section className="theme-paper relative overflow-hidden bg-background pt-44 pb-28 sm:pt-56 sm:pb-40">
      <span
        className="font-script pointer-events-none absolute top-24 -right-10 text-[clamp(7rem,16vw,15rem)] leading-none text-foreground/[0.04] select-none"
        aria-hidden
      >
        Leandro
      </span>
      <Container className="relative grid items-center gap-20 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Parallax strength={26}>
            <div className="relative mx-auto max-w-[420px]">
              <span
                className="absolute -inset-4 rounded-t-full border border-foreground/20"
                aria-hidden
              />
              <RevealImageArch />
              <RotatingBadge
                tone="dark"
                text="Fotografia com amor ✦ Desde o primeiro clique ✦ "
                className="absolute -bottom-10 -left-8 h-32 w-32 sm:-left-12 sm:h-36 sm:w-36"
              />
              <Reveal
                variant="right"
                delay={400}
                className="absolute -right-3 bottom-14 bg-ink px-6 py-4 text-ivory shadow-[0_30px_60px_-30px_var(--shadow-strong)] sm:-right-10"
              >
                <span className="font-script block text-4xl leading-none text-signature">
                  Leandro
                </span>
                <span className="eyebrow mt-2 block !text-[10px]">Fotógrafo</span>
              </Reveal>
            </div>
          </Parallax>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          <SectionHeader
            index="01"
            eyebrow="A Mente por detrás do Studio"
            title="Mais do que fotografar."
            accent="Contar histórias."
            text="O trabalho do Studio Leandro Photografia nasce da atenção ao que acontece entre um quadro e outro: a emoção, o movimento, a personalidade de quem está diante da lente, os detalhes que passam despercebidos e os momentos espontâneos que ninguém planeja."
          />

          <Reveal delay={150}>
            <blockquote className="relative mt-12 border-l border-brand pl-7">
              <p className="text-display text-[1.65rem] leading-snug text-foreground italic sm:text-[2rem]">
                “Sou um fotógrafo com muito amor e dedicação ao meu trabalho. Sempre estou
                registrando tudo e guardando as maiores e inesquecíveis lembranças!”
              </p>
              <footer className="mt-5 flex items-center gap-3">
                <span className="font-script text-3xl text-brand">Leandro</span>
              </footer>
            </blockquote>
          </Reveal>

          <Reveal delay={320}>
            <a
              href="#esportes"
              className="link-line eyebrow mt-10 !text-foreground hover:!text-brand"
            >
              Conheça o trabalho
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** Retrato do Leandro recortado dentro de um arco ciano */
function RevealImageArch() {
  return (
    <RevealImage
      src={leandroPhoto}
      alt="Leandro, fotógrafo do Studio Leandro Photografia, sorrindo com a câmera no colo"
      width={1080}
      height={1080}
      className="aspect-[4/5] rounded-t-full"
      maskClassName="bg-[radial-gradient(120%_90%_at_50%_100%,var(--color-signature),color-mix(in_oklab,var(--color-signature)_70%,var(--color-ink)))]"
      imgClassName="!object-contain object-bottom"
    />
  );
}

function WordsBand() {
  return (
    <section
      aria-label="Especialidades"
      className="overflow-hidden border-y border-ivory/8 bg-ink py-10 sm:py-14"
    >
      <Marquee speed={38}>
        {MARQUEE_WORDS.map((w, i) => (
          <span key={w} className="flex items-center">
            <span
              className={`text-display px-6 text-[clamp(3rem,7vw,6.5rem)] leading-none italic sm:px-10 ${
                i % 2 === 0
                  ? "text-ivory"
                  : "text-transparent [-webkit-text-stroke:1px_var(--color-stone)]"
              }`}
            >
              {w}
            </span>
            <span className="text-2xl text-signature" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}

function Sports({ photos }: { photos: Photo[] }) {
  return (
    <section id="esportes" className="bg-ink py-28 sm:py-40">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          index="02"
          eyebrow="Fotografia esportiva"
          title="Esporte em"
          accent="movimento."
          text="Cada segundo importa. Cada movimento conta. Registramos a intensidade do esporte em imagens que preservam a emoção de cada momento."
        />
        <Reveal delay={200} className="shrink-0">
          <a href="#contato" className="btn btn-outline">
            Solicitar cobertura
            <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </Container>
      <div className={`mt-16 sm:mt-20 ${BLEED}`}>
        <GalleryCarousel
          photos={photos}
          variant="portrait"
          autoplay
          label="Galeria de fotografia esportiva"
        />
      </div>
    </section>
  );
}

function Heroic() {
  return (
    <section className="grain relative overflow-hidden bg-ink-2 py-28 sm:py-40">
      <span
        className="text-display pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 text-[clamp(8rem,22vw,20rem)] leading-none whitespace-nowrap text-ivory/[0.025] uppercase italic select-none"
        aria-hidden
      >
        Coragem
      </span>
      <Container className="relative grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-5">
          <Parallax strength={36}>
            <RevealImage
              src={editorialPhoto}
              alt="Bombeira militar sendo resfriada com água após uma prova de resistência"
              width={640}
              height={853}
              className="aspect-[3/4] rounded-[3px]"
            />
          </Parallax>
          <span className="absolute -top-5 -left-3 bg-signature px-4 py-2 text-[10px] font-bold tracking-[0.24em] text-on-signature uppercase sm:-left-6">
            Atos heroicos
          </span>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal variant="fade">
            <span className="eyebrow flex items-center gap-4">
              <span className="h-px w-10 bg-signature" aria-hidden />
              Coragem em cada quadro
            </span>
          </Reveal>
          <SplitText
            text="Uma ação de humanidade, registrada"
            accent="eternamente no tempo."
            className="text-display mt-7 text-[clamp(2.4rem,4.6vw,4.25rem)] text-ivory"
          />
          <Reveal delay={200}>
            <p className="mt-8 max-w-lg text-[1.02rem] leading-relaxed text-stone">
              Existem gestos que duram segundos e significam uma vida inteira. A fotografia é o que
              impede que eles se percam: o esforço até o limite, o socorro que chega, a mão
              estendida a quem precisa. Registrar atos heroicos é transformar coragem em memória —
              imagens que honram quem age quando ninguém está olhando.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <a href="#contato" className="btn btn-primary mt-10">
              Solicitar orçamento
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function EventsGrid({ photos, onOpen }: { photos: Photo[]; onOpen: (i: number) => void }) {
  // photos = tudo menos o destaque; o índice real no lightbox é i + 1
  const groups: Photo[][] = [];
  for (let i = 0; i < photos.length; i += 4) groups.push(photos.slice(i, i + 4));

  return (
    <div className="mt-3 space-y-3 sm:mt-6 sm:space-y-6">
      {groups.map((g, gi) => {
        const base = gi * 4 + 1;
        if (g.length < 4)
          return (
            <div key={gi} className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {g.map((p, i) => (
                <PhotoTile
                  key={p.id}
                  photo={p}
                  ratio="aspect-[2/3]"
                  delay={i * 90}
                  onOpen={() => onOpen(base + i)}
                />
              ))}
            </div>
          );
        const [a, b, c, d] = g as [Photo, Photo, Photo, Photo];
        // Grade editorial: retrato | paisagem + quadrado | retrato
        return (
          <div key={gi} className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            <PhotoTile photo={a} ratio="aspect-[2/3]" onOpen={() => onOpen(base)} />
            <div className="order-3 col-span-2 flex gap-3 sm:gap-6 lg:order-2 lg:col-span-1 lg:mt-20 lg:flex-col">
              <PhotoTile
                photo={b}
                ratio="aspect-[3/2]"
                delay={120}
                onOpen={() => onOpen(base + 1)}
              />
              <PhotoTile
                photo={c}
                ratio="aspect-[3/2] lg:aspect-square"
                delay={200}
                onOpen={() => onOpen(base + 2)}
              />
            </div>
            <PhotoTile
              photo={d}
              ratio="aspect-[2/3]"
              delay={160}
              className="order-2 lg:order-3"
              onOpen={() => onOpen(base + 3)}
            />
          </div>
        );
      })}
    </div>
  );
}

function Events({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [lead, ...rest] = photos;

  return (
    <section id="eventos" className="theme-paper bg-background py-28 sm:py-40">
      <Container>
        <SectionHeader
          index="03"
          eyebrow="Eventos e celebrações"
          title="Histórias que acontecem uma vez."
          accent="Memórias para sempre."
          text="Casamentos, aniversários, celebrações e eventos sociais registrados com elegância, intimidade e respeito pelo que acontece de verdade."
          align="center"
        />

        {lead && (
          <div className="relative mt-16 sm:mt-20">
            <button
              type="button"
              onClick={() => setOpen(0)}
              aria-label={`Ampliar fotografia: ${lead.alt}`}
              className="group block w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signature"
            >
              <RevealImage
                src={lead.src}
                alt={lead.alt}
                width={1376}
                height={768}
                className="aspect-[4/3] rounded-[3px] sm:aspect-[21/9]"
                imgClassName="transition-transform duration-[1.8s] group-hover:scale-[1.03]"
                objectPosition={lead.focus ?? "50% 30%"}
              />
            </button>
            <Reveal
              variant="left"
              delay={500}
              className="absolute bottom-5 left-5 bg-ink/80 px-5 py-3 text-ivory backdrop-blur-md sm:bottom-8 sm:left-8"
            >
              <span className="eyebrow block !text-signature">{lead.category}</span>
              <span className="text-display mt-1 block text-xl italic">{lead.title}</span>
            </Reveal>
          </div>
        )}

        <EventsGrid photos={rest} onOpen={setOpen} />
      </Container>

      <Lightbox
        photos={photos}
        index={open}
        onClose={() => setOpen(null)}
        onIndexChange={setOpen}
      />
    </section>
  );
}

function Marathons({ photos }: { photos: Photo[] }) {
  return (
    <section id="portfolio" className="bg-ink py-28 sm:py-40">
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <SectionHeader
            index="04"
            eyebrow="Fotos de Maratonas"
            title="Cada esforço"
            accent="valeu a pena."
          />
        </div>
        <Reveal delay={200} className="lg:col-span-5">
          <p className="text-[1.02rem] leading-relaxed text-stone sm:text-lg">
            Na maratona, a fotografia é o troféu que fica. É ela que guarda o suor do percurso, o
            alívio da linha de chegada e a medalha erguida — a prova visível de que cada treino,
            cada quilômetro e cada superação tiveram sentido.
          </p>
        </Reveal>
      </Container>

      <div className={`mt-16 sm:mt-20 ${BLEED}`}>
        <GalleryCarousel
          photos={photos}
          variant="tall"
          label="Galeria de fotografias de maratonas"
        />
      </div>
    </section>
  );
}

function Shows({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [lead, ...rest] = photos;

  return (
    <section id="shows" className="grain relative overflow-hidden bg-ink-2 py-28 sm:py-40">
      <Container>
        <SectionHeader
          index="05"
          eyebrow="Shows e festas"
          title="A energia do show,"
          accent="eternizada."
          text="Luzes, música e emoção coletiva. Registramos os melhores momentos de shows e festas — a alegria do público, os encontros e a atmosfera que só quem estava lá viveu."
          align="center"
        />

        <div className="mt-16 sm:mt-20">
          {lead && (
            <PhotoTile
              photo={lead}
              ratio="aspect-[4/3] sm:aspect-[21/9]"
              onOpen={() => setOpen(0)}
            />
          )}
          <div className="mt-3 grid grid-cols-3 gap-3 sm:mt-6 sm:gap-6">
            {rest.map((p, i) => (
              <PhotoTile
                key={p.id}
                photo={p}
                ratio="aspect-[2/3]"
                delay={(i % 3) * 100}
                className={i % 3 === 1 ? "sm:mt-16" : ""}
                onOpen={() => setOpen(i + 1)}
              />
            ))}
          </div>
        </div>
      </Container>

      <Lightbox
        photos={photos}
        index={open}
        onClose={() => setOpen(null)}
        onIndexChange={setOpen}
      />
    </section>
  );
}

function BestOfMonth({ photos }: { photos: Photo[] }) {
  return (
    <section className="theme-paper bg-background py-28 sm:py-40">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="06"
            eyebrow="Curadoria"
            title="Melhores fotos"
            accent="do mês."
            text="Uma seleção editorial das imagens que mais se destacaram na última temporada de trabalhos."
          />
          <Reveal delay={200} className="shrink-0">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="link-line eyebrow !text-foreground hover:!text-brand"
            >
              Ver mais no Instagram
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
        <div className="mt-16 sm:mt-20">
          <PhotoMosaic photos={photos} />
        </div>
      </Container>
    </section>
  );
}

function Voices() {
  return (
    <section className="bg-ink py-28 sm:py-40">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeader eyebrow="Depoimentos" title="O que dizem" accent="nossos clientes." />
        </div>
        <div className="pt-6 lg:col-span-7 lg:col-start-6 lg:pt-24">
          <Testimonials items={TESTIMONIALS} />
        </div>
      </Container>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="bg-ink py-28 sm:py-40">
      <Container>
        <SectionHeader eyebrow="Localização" title="Visite o Studio" accent="Leandro Photografia" />
        <div className="mt-16 sm:mt-20">
          <StudioLocation />
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <section id="contato" className="relative bg-ink py-28 sm:py-40">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(50%_60%_at_50%_0%,color-mix(in_oklab,var(--color-signature)_8%,transparent),transparent_70%)]"
        aria-hidden
      />
      <Container className="relative">
        <SectionHeader
          eyebrow="Contato"
          title="Vamos transformar seu momento em"
          accent="imagem?"
          text="Conte o que você tem em mente. Respondemos com as possibilidades de cobertura e o orçamento."
          align="center"
        />

        <div className="mt-16 grid gap-10 sm:mt-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="min-w-0 lg:col-span-8">
            <ContactForm />
          </Reveal>

          <Reveal variant="right" delay={120} className="min-w-0 lg:col-span-4">
            <ContactChannels />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** Mistura as seções (uma foto de cada por vez) para a faixa do Instagram. */
function instagramPhotos(p: SitePhotos): Photo[] {
  const lists = [p.esportes, p.shows, p.maratonas, p.eventos];
  const out: Photo[] = [];
  for (let i = 0; out.length < 12 && i < 6; i += 1) {
    for (const l of lists) {
      const photo = l[i];
      if (photo && out.length < 12) out.push(photo);
    }
  }
  return out;
}

function Index() {
  const photos = Route.useLoaderData();

  return (
    <div className="overflow-x-clip bg-ink">
      <Intro />
      <ScrollProgress />
      <Header />
      <FloatingButtons />

      <main>
        <Hero photos={photos.hero} />
        <ServicesStrip />
        <About />
        <WordsBand />
        <Sports photos={photos.esportes} />
        <Heroic />
        <Events photos={photos.eventos} />
        <Marathons photos={photos.maratonas} />
        <Shows photos={photos.shows} />
        <BestOfMonth photos={photos.melhores} />
        <Voices />
        <Studio />
        <InstagramStrip photos={instagramPhotos(photos)} />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

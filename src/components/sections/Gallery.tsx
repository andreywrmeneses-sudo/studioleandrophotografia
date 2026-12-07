"use client";

import { useEffect, useRef, useState } from "react";

import { InstagramIcon } from "@/components/ui/Icons";
import { Lightbox } from "@/components/ui/Lightbox";
import { SiteImage } from "@/components/ui/SiteImage";
import { CONTACT } from "@/data/site";
import type { SitePhoto } from "@/lib/site-photos";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

export type GalleryGroup = "eventos" | "ensaios" | "esportes" | "maratonas" | "shows";

export const GROUP_LABEL: Record<GalleryGroup, string> = {
  eventos: "Casamentos e eventos",
  ensaios: "Ensaios",
  esportes: "Esportes",
  maratonas: "Maratonas",
  shows: "Shows",
};

export interface GalleryEntry {
  photo: SitePhoto;
  group: GalleryGroup;
}

type Filter = "todos" | GalleryGroup;

/* proporções alternadas — ritmo editorial no mosaico */
const RATIOS = ["4 / 5", "1 / 1", "3 / 4", "4 / 5", "3 / 4", "1 / 1", "4 / 5"];

/**
 * Portfólio — todas as fotos das seções do painel (Esportes, Eventos,
 * Maratonas, Shows) + os ensaios do Instagram, com filtro (Flip) e visualizador.
 */
export function Gallery({ entries }: { entries: GalleryEntry[] }) {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const flip = useRef<Flip.FlipState | null>(null);
  const [filter, setFilter] = useState<Filter>("todos");
  const [open, setOpen] = useState<number | null>(null);

  const groups = (Object.keys(GROUP_LABEL) as GalleryGroup[]).filter((g) => entries.some((e) => e.group === g));
  const items = entries.filter((e) => filter === "todos" || e.group === filter);

  const choose = (f: Filter) => {
    if (f === filter) return;
    const cells = grid.current?.querySelectorAll(".gl__item");
    if (cells?.length && !prefersReducedMotion()) flip.current = Flip.getState(cells);
    setFilter(f);
  };

  useEffect(() => {
    const state = flip.current;
    if (!state || !grid.current) return;
    flip.current = null;
    Flip.from(state, {
      targets: grid.current.querySelectorAll(".gl__item"),
      duration: 0.8,
      ease: "power3.inOut",
      absolute: true,
      stagger: 0.015,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.6 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.92, duration: 0.4 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [filter]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      ScrollTrigger.batch(".gl__item", {
        start: "top 92%",
        once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.08, ease: "apple" }),
      });
    },
    { scope: root },
  );

  return (
    <section className="gl" id="portfolio" ref={root} aria-labelledby="gl-title">
      <div className="container">
        <header className="gl__head">
          <div>
            <p className="eyebrow" data-reveal="fade">
              Portfólio
            </p>
            <h2 className="section-title" id="gl-title" data-reveal="lines">
              Histórias <span className="sunlit">reais</span>, contadas em luz.
            </h2>
          </div>
          <div className="gl__filters glass" role="tablist" aria-label="Filtrar portfólio" data-reveal="fade">
            {(["todos", ...groups] as Filter[]).map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className="gl__filter"
                onClick={(e) => {
                  // no celular a faixa desliza: traz o filtro escolhido para a vista
                  e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                  choose(f);
                }}
              >
                {f === "todos" ? "Todos" : GROUP_LABEL[f]}
              </button>
            ))}
          </div>
        </header>

        <div className="gl__grid" ref={grid}>
          {items.map((e, i) => (
            <button
              key={`${e.group}-${e.photo.id}`}
              className="gl__item"
              data-flip-id={`${e.group}-${e.photo.id}`}
              onClick={() => setOpen(i)}
              aria-label={`Ampliar: ${e.photo.alt}`}
              style={{ aspectRatio: RATIOS[i % RATIOS.length] }}
            >
              <SiteImage photo={e.photo} sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" />
              <span className="gl__tag glass--dark">{e.photo.title || GROUP_LABEL[e.group]}</span>
            </button>
          ))}
        </div>

        <div className="gl__more" data-reveal="fade">
          <p>Mais trabalhos todos os dias no Instagram.</p>
          <div>
            {CONTACT.instagram.map((ig) => (
              <a key={ig.handle} className="btn btn--ink btn--sm" href={ig.url} target="_blank" rel="noreferrer">
                <InstagramIcon width={16} height={16} /> {ig.handle}
              </a>
            ))}
          </div>
        </div>
      </div>

      {open !== null && <Lightbox items={items.map((e) => e.photo)} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

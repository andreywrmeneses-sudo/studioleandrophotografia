"use client";

import { useState } from "react";

import { ArrowUpRight } from "@/components/ui/Icons";
import { Lightbox } from "@/components/ui/Lightbox";
import { SiteImage } from "@/components/ui/SiteImage";
import { CONTACT } from "@/data/site";
import type { SitePhoto } from "@/lib/site-photos";

/**
 * Curadoria — "Melhores fotos do mês" (seção do painel). Mosaico editorial:
 * a primeira foto (ou a marcada como destaque) abre grande.
 */
export function BestOfMonth({ photos }: { photos: SitePhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  if (photos.length === 0) return null;
  const featured = photos.findIndex((p) => p.featured);
  const list = featured > 0 ? [photos[featured], ...photos.filter((_, i) => i !== featured)] : photos;

  return (
    <section className="bm" aria-labelledby="bm-title">
      <div className="container">
        <header className="bm__head">
          <div>
            <p className="eyebrow" data-reveal="fade">
              Curadoria
            </p>
            <h2 className="section-title" id="bm-title" data-reveal="lines">
              Melhores fotos <span className="sunlit">do mês.</span>
            </h2>
          </div>
          <div className="bm__side" data-reveal="fade" data-delay="0.1">
            <p className="lead">Uma seleção editorial das imagens que mais se destacaram na última temporada de trabalhos.</p>
            <a className="bm__ig" href={CONTACT.instagram[1].url} target="_blank" rel="noreferrer">
              Ver mais no Instagram <ArrowUpRight width={16} height={16} />
            </a>
          </div>
        </header>

        <div className="bm__grid">
          {list.slice(0, 9).map((p, i) => (
            <button key={p.id} className={`bm__cell bm__cell--${i}`} onClick={() => setOpen(i)} aria-label={`Ampliar: ${p.alt}`} data-reveal="fade" data-delay={String((i % 3) * 0.08)}>
              <SiteImage photo={p} sizes={i === 0 ? "(max-width: 900px) 100vw, 50vw" : "(max-width: 900px) 50vw, 25vw"} />
              <span className="bm__cap">
                <small>{p.category}</small>
                {p.title}
              </span>
            </button>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox items={list.slice(0, 9)} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

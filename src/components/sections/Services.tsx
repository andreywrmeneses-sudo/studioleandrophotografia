"use client";

import { useRef, type CSSProperties } from "react";

import { ArrowRight } from "@/components/ui/Icons";
import { SiteImage } from "@/components/ui/SiteImage";
import { whatsappUrl, type Service } from "@/data/site";
import type { SitePhoto } from "@/lib/site-photos";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

export type ServiceScene = Service & { media: SitePhoto[] };

/** Abaixo disso a foto fica mole se for esticada na tela inteira. */
const LOWRES = 1000;
const isLow = (media: SitePhoto[]) => media.some((p) => p.width !== undefined && p.width < LOWRES);

/**
 * Especialidades — nada de cards: cada serviço é uma cena de tela cheia com
 * as fotos reais da seção correspondente do painel. As cenas empilham presas
 * no topo; a de trás recua e escurece enquanto a próxima sobe por cima.
 */
export function Services({ scenes }: { scenes: ServiceScene[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const panels = gsap.utils.toArray<HTMLElement>(".svc__panel");
      panels.forEach((panel, i) => {
        const next = panels[i + 1];
        const card = panel.querySelector(".svc__scene");
        const img = panel.querySelectorAll(".svc__media .ph:not(.svc__ambient) img");

        gsap.fromTo(img, { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "top top", scrub: 0.6 } });

        gsap.from(panel.querySelectorAll(".svc__info > *"), {
          y: 30,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.07,
          ease: "apple",
          scrollTrigger: { trigger: panel, start: "top 55%", once: true },
        });

        if (!next) return;
        gsap.to(card, { scale: 0.9, "--dim": 0.55, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: 0.6 } });
      });
    },
    { scope: root },
  );

  return (
    <section className="svc" id="especialidades" ref={root} aria-labelledby="svc-title">
      <header className="container svc__head">
        <p className="eyebrow" data-reveal="fade">
          Especialidades
        </p>
        <h2 className="section-title" id="svc-title" data-reveal="lines">
          Seis jeitos de <span className="sunlit">guardar</span> um momento.
        </h2>
        <p className="lead" data-reveal="fade" data-delay="0.15">
          Da linha de chegada ao “sim”. Cada cobertura tem o seu ritmo — e a mesma atenção a cada detalhe.
        </p>
      </header>

      <div className="svc__list">
        {scenes.map((s) => {
          const low = isLow(s.media);
          return (
          <article className="svc__panel" key={s.id} id={`svc-${s.id}`} aria-labelledby={`svc-${s.id}-t`}>
            <div className="svc__scene">
              {/* foto de baixa resolução: mostrada no tamanho em que ela aguenta,
                  sobre um fundo desfocado dela mesma (em vez de esticada e mole) */}
              {low && <SiteImage photo={s.media[0]} alt="" className="svc__ambient" sizes="40vw" quality={70} />}
              <div className={`svc__media svc__media--${s.media.length}${low ? " svc__media--low" : ""}`}>
                {s.media.map((p, k) => (
                  <SiteImage
                    key={`${p.id}-${k}`}
                    photo={p}
                    alt=""
                    style={low && p.width && p.height ? ({ "--ar": `${p.width} / ${p.height}` } as CSSProperties) : undefined}
                    sizes={
                      low
                        ? "(max-width: 900px) 70vw, 30vw"
                        : s.media.length > 2
                          ? "(max-width: 900px) 50vw, 34vw"
                          : s.media.length === 2
                            ? "(max-width: 900px) 100vw, 55vw"
                            : "(max-width: 900px) 100vw, 96vw"
                    }
                  />
                ))}
              </div>
              <div className="svc__shade" aria-hidden />

              <div className="svc__info glass--dark">
                <span className="svc__index">
                  {s.index} / 0{scenes.length} · {s.eyebrow}
                </span>
                <h3 id={`svc-${s.id}-t`} className="svc__title display">
                  {s.title} <em>{s.accent}</em>
                </h3>
                <p className="svc__text">{s.text}</p>
                <ul className="svc__items">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <a className="btn btn--light btn--sm" href={whatsappUrl(s.ask)} target="_blank" rel="noreferrer">
                  Solicitar cobertura <ArrowRight width={16} height={16} />
                </a>
              </div>
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}

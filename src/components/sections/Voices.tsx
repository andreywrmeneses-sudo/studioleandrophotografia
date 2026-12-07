"use client";

import { useEffect, useRef, useState } from "react";

import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { TESTIMONIALS } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const AUTOPLAY = 6500;

/**
 * Depoimentos — uma frase por vez, grande, sobre uma foto real desfocada
 * atrás de um painel de vidro. Troca sozinha, pausa ao passar o mouse.
 */
export function Voices() {
  const root = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % n), AUTOPLAY);
    return () => window.clearTimeout(t);
  }, [i, paused, n]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(".vc__quote-in", { yPercent: 40, autoAlpha: 0, filter: "blur(8px)" }, { yPercent: 0, autoAlpha: 1, filter: "blur(0px)", duration: 1, ease: "apple" });
    },
    { scope: root, dependencies: [i] },
  );

  const t = TESTIMONIALS[i];

  return (
    <section
      className="vc"
      ref={root}
      aria-labelledby="vc-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="vc__bg" aria-hidden>
        <div data-parallax="0.18" className="vc__bg-par">
          <Photo slug="show-turma" alt="" sizes="100vw" quality={70} />
        </div>
      </div>

      <div className="container">
        <div className="vc__panel glass--dark" data-reveal="fade">
          <p className="eyebrow eyebrow--night" id="vc-title">
            Quem viveu, conta
          </p>

          <blockquote className="vc__quote" aria-live="polite">
            <div className="vc__quote-in" key={i}>
              <p className="display">“{t.quote}”</p>
              <cite>{t.context}</cite>
            </div>
          </blockquote>

          <div className="vc__controls">
            <div className="vc__dots" role="tablist" aria-label="Escolher depoimento">
              {TESTIMONIALS.map((d, k) => (
                <button key={d.quote} role="tab" aria-selected={k === i} aria-label={`Depoimento ${k + 1}`} onClick={() => setI(k)}>
                  <span style={k === i && !paused ? { animationDuration: `${AUTOPLAY}ms` } : undefined} />
                </button>
              ))}
            </div>
            <div className="vc__arrows">
              <button onClick={() => setI((v) => (v - 1 + n) % n)} aria-label="Depoimento anterior">
                <ArrowLeft />
              </button>
              <button onClick={() => setI((v) => (v + 1) % n)} aria-label="Próximo depoimento">
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

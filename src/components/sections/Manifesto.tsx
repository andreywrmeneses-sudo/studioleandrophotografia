"use client";

import { useRef } from "react";

import { Logo } from "@/components/ui/Logo";
import { Photo } from "@/components/ui/Photo";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Palavras entre *asteriscos* acendem com a luz do fim de tarde. */
const TEXT =
  "Fotografia é *memória* que dá pra tocar. Na luz *natural* do fim de tarde em São Luís ou no meio da festa, a gente registra o que acontece de *verdade* — o olhar, o abraço, a chegada. Sem pose forçada. Com *afeto.*";

const WORDS = TEXT.split(" ").map((w) => ({ word: w.replace(/\*/g, ""), hot: w.startsWith("*") }));

/**
 * Manifesto — o tom de voz do Instagram em uma frase longa que acende
 * palavra por palavra com a rolagem (como no breno-bike), e três fotos
 * reais flutuando em velocidades diferentes.
 */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".mf__word",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".mf__text", start: "top 80%", end: "bottom 50%", scrub: 0.7 },
        },
      );
      gsap.utils.toArray<HTMLElement>(".mf__float").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 80 + i * 40 },
          {
            y: -60 - i * 50,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section className="mf" ref={root} aria-label="O studio">
      <div className="container mf__grid">
        <div>
          <p className="eyebrow" data-reveal="fade">
            O studio
          </p>
          <h2 className="mf__text">
            {WORDS.map((w, i) => (
              <span key={i} className={`mf__word${w.hot ? " sunlit" : ""}`}>
                {w.word}{" "}
              </span>
            ))}
          </h2>
          <div className="mf__sign" data-reveal="fade">
            <Logo className="mf__logo" />
            <p>
              Leandro · fotógrafo
              <br />
              <span>São Luís – MA e toda a região</span>
            </p>
          </div>
        </div>

        <div className="mf__stack" aria-hidden>
          <Photo slug="gestante-praia" alt="" sizes="(max-width: 900px) 46vw, 22vw" className="mf__float mf__float--a" />
          <Photo slug="casamento-casal" alt="" sizes="(max-width: 900px) 40vw, 18vw" className="mf__float mf__float--b" />
          <Photo slug="corrida-alegria" alt="" sizes="(max-width: 900px) 36vw, 16vw" className="mf__float mf__float--c" focus="50% 30%" />
        </div>
      </div>
    </section>
  );
}

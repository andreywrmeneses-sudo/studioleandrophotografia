"use client";

import { useRef } from "react";

import { Photo } from "@/components/ui/Photo";
import { PROCESS } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Como funciona — cena escura (o "quarto escuro" do fotógrafo). A linha do
 * tempo se desenha com a rolagem e cada etapa acende quando a linha chega.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const steps = gsap.utils.toArray<HTMLElement>(".pc__step");
      gsap.fromTo(
        ".pc__rail-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".pc__steps", start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        },
      );
      steps.forEach((s) => {
        gsap.fromTo(
          s,
          { autoAlpha: 0.25 },
          {
            autoAlpha: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: s, start: "top 66%", toggleActions: "play none none reverse" },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section className="pc" ref={root} aria-labelledby="pc-title">
      <div className="container pc__grid">
        <div className="pc__side">
          <p className="eyebrow eyebrow--night" data-reveal="fade">
            Como funciona
          </p>
          <h2 className="section-title" id="pc-title" data-reveal="lines">
            Do primeiro <span className="sunlit">oi</span> à entrega.
          </h2>
          <div className="pc__photo" data-reveal="clip">
            <Photo slug="casamento-noiva" alt="Noiva com o buquê, retratada pelo Studio Leandro" sizes="(max-width: 900px) 90vw, 34vw" focus="50% 30%" />
          </div>
        </div>

        <ol className="pc__steps">
          <span className="pc__rail" aria-hidden>
            <span className="pc__rail-fill" />
          </span>
          {PROCESS.map((p) => (
            <li className="pc__step" key={p.k}>
              <span className="pc__k">{p.k}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

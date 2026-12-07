"use client";

import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Animações de entrada compartilhadas — o vocabulário de movimento do site,
 * aplicado por atributo para as seções continuarem sendo componentes de
 * servidor (leves):
 *
 *   data-reveal="lines"  título sobe linha a linha, mascarado
 *   data-reveal="fade"   surge subindo com leve desfoque
 *   data-reveal="clip"   foto abre como cortina, com zoom saindo
 *   data-parallax="0.12" desloca na rolagem (fração da altura)
 *
 * Tudo dosado: uma vez só (once), curvas longas e macias.
 */
export function Reveals() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;

    const splits: SplitText[] = [];

    gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
      const delay = Number(el.dataset.delay ?? 0);
      splits.push(
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 115,
              duration: 1.25,
              stagger: 0.09,
              delay,
              ease: "apple",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        }),
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
      gsap.from(el, {
        autoAlpha: 0,
        y: 28,
        filter: "blur(6px)",
        duration: 1.1,
        delay: Number(el.dataset.delay ?? 0),
        ease: "apple",
        clearProps: "filter",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
      const img = el.querySelector("img");
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      tl.fromTo(el, { clipPath: "inset(18% 8% 18% 8% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.5, ease: "apple", clearProps: "clipPath" });
      if (img) tl.fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.8, ease: "apple" }, 0);
    });

    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const k = Number(el.dataset.parallax ?? 0.1);
      gsap.fromTo(
        el,
        { yPercent: -k * 50 },
        {
          yPercent: k * 50,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      );
    });

    // imagens carregando depois mudam alturas: recalcula os gatilhos
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      splits.forEach((s) => s.revert());
    };
  });

  return null;
}

"use client";

import { useEffect, useRef, useState } from "react";

import { scrollToTarget } from "@/components/effects/SmoothScroll";
import { ArrowRight, CameraIcon, HeartIcon, InstagramIcon, SparkIcon, SunIcon, WhatsappIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { SiteImage } from "@/components/ui/SiteImage";
import type { SitePhoto } from "@/lib/site-photos";
import { CONTACT, whatsappUrl } from "@/data/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

const FEATURES = [
  { icon: CameraIcon, title: "Profissional", text: "Equipamento completo e direção leve" },
  { icon: SunIcon, title: "Luz natural", text: "Praia, fim de tarde e studio" },
  { icon: SparkIcon, title: "Tratamento autoral", text: "Cada foto editada uma a uma" },
  { icon: HeartIcon, title: "Com afeto", text: "Do primeiro clique à entrega" },
];

const RING = "STUDIO LEANDRO PHOTOGRAFIA · 35mm 1:1.4 · SÃO LUÍS — MA · LUZ NATURAL · ";

/**
 * HERO — a referência "We Capture What Matters": título à esquerda, uma
 * objetiva gigante sobre o pedestal e a barra de vidro com os diferenciais.
 *
 * O truque: a foto que aparece refletida no vidro da lente é a MESMA camada
 * que, com a rolagem, abre como um diafragma até ocupar a tela toda — a imagem
 * acompanha o scroll e vira o fundo da próxima cena.
 */
const ROTATE_MS = 4200;

export function Hero({ slides = [] }: { slides?: SitePhoto[] }) {
  const root = useRef<HTMLElement>(null);
  /* 0 = foto da praia (alta resolução, a que abre em tela cheia);
     1… = as fotos da seção "Abertura" do painel, alternando dentro da lente */
  const [slide, setSlide] = useState(0);
  const total = slides.length + 1;

  useEffect(() => {
    if (total < 2 || prefersReducedMotion()) return;
    let timer = 0;
    const atTop = () => window.scrollY < 24;
    const tick = () => {
      if (atTop() && !document.hidden) setSlide((s) => (s + 1) % total);
      timer = window.setTimeout(tick, ROTATE_MS);
    };
    timer = window.setTimeout(tick, ROTATE_MS + 1200);
    // ao começar a rolar, a lente volta para a foto que se abre na tela
    const onScroll = () => !atTop() && setSlide(0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [total]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const sticky = q<HTMLElement>(".hero__sticky")[0];
      const box = q<HTMLElement>(".hero__lens")[0];
      const shot = q<HTMLElement>(".hero__shot")[0];
      const shotImg = q<HTMLElement>(".hero__shot-img")[0];
      const reduce = prefersReducedMotion();

      /* geometria da lente em relação à tela presa (sticky) */
      const geo = () => {
        // offset* ignora transformações: a medida é a do layout, não a da animação
        const W = sticky.clientWidth;
        const H = sticky.clientHeight;
        const D = box.offsetWidth * 0.62; // diâmetro do vidro
        const cx = box.offsetLeft + box.offsetWidth / 2;
        const cy = box.offsetTop + box.offsetHeight / 2;
        return {
          W,
          H,
          D,
          cx,
          cy,
          R: Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 4,
        };
      };

      let g = geo();
      /* a foto começa como um quadrado do tamanho do vidro (enquadramento
         completo) e cresce até cobrir a tela — sem cortes estranhos no celular */
      const inLens = () => ({ left: g.cx - g.D * 0.53, top: g.cy - g.D * 0.53, width: g.D * 1.06, height: g.D * 1.06 });
      const refreshGeo = () => (g = geo());
      ScrollTrigger.addEventListener("refreshInit", refreshGeo);

      const placeInLens = () => {
        gsap.set(shot, { "--cx": `${g.cx}px`, "--cy": `${g.cy}px`, "--r": `${g.D / 2}px` });
        gsap.set(shotImg, inLens());
      };
      placeInLens();
      el.setAttribute("data-ready", "");

      if (reduce) {
        el.setAttribute("data-static", "");
        const onResize = () => {
          refreshGeo();
          placeInLens();
        };
        window.addEventListener("resize", onResize);
        return () => {
          window.removeEventListener("resize", onResize);
          ScrollTrigger.removeEventListener("refreshInit", refreshGeo);
        };
      }

      /* ── entrada: o diafragma abre, a lente gira até o encaixe ── */
      gsap.set(shot, { "--iris": 0 });
      // espera a cortina da intro subir (CSS, ~1,1 s)
      const intro = gsap.timeline({ defaults: { ease: "apple" }, delay: 1.05 });
      intro
        .fromTo(q(".hero__line > span"), { yPercent: 115 }, { yPercent: 0, duration: 1.3, stagger: 0.09 }, 0)
        .fromTo(q(".hero__fade"), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08 }, 0.35)
        .fromTo(q(".lens"), { scale: 0.82, rotation: -28, autoAlpha: 0 }, { scale: 1, rotation: 0, autoAlpha: 1, duration: 1.8 }, 0.1)
        .fromTo(q(".hero__stand-in"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.4 }, 0.25)
        .fromTo(q(".hero__arch-par"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, 0)
        .fromTo(q(".hero__orb-in"), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1.6, stagger: 0.12 }, 0.4)
        .to(shot, { "--iris": 1, duration: 1.5, ease: "iris" }, 0.55)
        .fromTo(q(".hero__lens--glare"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 1.1)
        .fromTo(q(".hero__social li"), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.9, stagger: 0.06 }, 0.9)
        .fromTo(q(".hero__dock-in"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0.9);

      /* ── rolagem: entramos na lente e a foto vira a cena seguinte ── */
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.9,
          invalidateOnRefresh: true,
          onEnter: () => intro.progress(1),
        },
      });

      tl.to(q(".hero__copy"), { y: -80, autoAlpha: 0, duration: 0.3 }, 0)
        .to(q(".hero__dock"), { y: 60, autoAlpha: 0, duration: 0.25 }, 0)
        .to(q(".hero__social"), { autoAlpha: 0, duration: 0.2 }, 0)
        .to(q(".hero__orb--a"), { x: -120, y: -80, autoAlpha: 0, duration: 0.45 }, 0)
        .to(q(".hero__orb--b"), { x: 140, y: -120, autoAlpha: 0, duration: 0.45 }, 0)
        .to(q(".hero__orb--c"), { x: 160, y: 120, autoAlpha: 0, duration: 0.45 }, 0)
        .to(q(".hero__arch"), { scale: 1.35, autoAlpha: 0, duration: 0.45 }, 0)
        .to(q(".hero__stand"), { y: 160, autoAlpha: 0, duration: 0.4 }, 0.05)
        .to(box, { scale: 2.6, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, 0.06)
        .to(q(".lens__glare"), { autoAlpha: 0, duration: 0.25 }, 0.12)
        .fromTo(
          shot,
          { "--r": () => `${g.D / 2}px`, "--cx": () => `${g.cx}px`, "--cy": () => `${g.cy}px` },
          { "--r": () => `${g.R}px`, "--cx": () => `${g.cx}px`, "--cy": () => `${g.cy}px`, duration: 0.62, ease: "power2.inOut" },
          0.1,
        )
        .fromTo(
          shotImg,
          { left: () => inLens().left, top: () => inLens().top, width: () => inLens().width, height: () => inLens().height },
          { left: 0, top: 0, width: () => g.W, height: () => g.H, duration: 0.62, ease: "power2.inOut" },
          0.1,
        )
        .fromTo(q(".hero__shade"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, 0.6)
        .fromTo(q(".hero__after"), { "--rise": 1 }, { "--rise": 0, duration: 0.26 }, 0.68)
        .fromTo(q(".hero__after-fade"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.2, stagger: 0.04 }, 0.76)
        .to(shotImg, { scale: 1.06, duration: 0.3 }, 0.72);

      /* ── profundidade no mouse (só desktop): lente, orbes e arco ── */
      if (isFinePointer()) {
        const layers = [
          { el: q(".lens-par")[0], k: -18 },
          { el: q(".hero__arch-par")[0], k: 10 },
          { el: q(".hero__orbs")[0], k: 26 },
        ].map((l) => ({
          x: gsap.quickTo(l.el, "x", { duration: 1.4, ease: "power3.out" }),
          y: gsap.quickTo(l.el, "y", { duration: 1.4, ease: "power3.out" }),
          k: l.k,
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => {
            l.x(nx * l.k);
            l.y(ny * l.k * 0.6);
          });
        };
        el.addEventListener("pointermove", onMove);
        return () => {
          el.removeEventListener("pointermove", onMove);
          ScrollTrigger.removeEventListener("refreshInit", refreshGeo);
        };
      }

      return () => ScrollTrigger.removeEventListener("refreshInit", refreshGeo);
    },
    { scope: root },
  );

  return (
    <section className="hero" id="inicio" ref={root} aria-label="Abertura">
      <div className="hero__sticky">
        <div className="hero__sky" aria-hidden />

        <div className="hero__arch-par" aria-hidden>
          <div className="hero__arch" />
        </div>

        <div className="hero__orbs" aria-hidden>
          {(["a", "b", "c"] as const).map((k) => (
            <span key={k} className={`hero__orb hero__orb--${k}`}>
              <span className="hero__orb-in" />
            </span>
          ))}
        </div>

        <div className="hero__stand-in" aria-hidden>
          <div className="hero__stand" />
        </div>

        {/* a objetiva: anel serrilhado, anel com a gravação e o vidro */}
        <div className="hero__lens" aria-hidden>
          <div className="lens-par">
            <div className="lens">
              <div className="lens__grip" />
              <div className="lens__body">
                <svg className="lens__engrave" viewBox="0 0 200 200">
                  <defs>
                    <path id="lens-ring" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                  </defs>
                  <text>
                    <textPath href="#lens-ring">{RING}</textPath>
                  </text>
                </svg>
              </div>
              <div className="lens__bevel" />
              <div className="lens__cyan" />
            </div>
          </div>
        </div>

        {/* a foto: começa dentro do vidro e abre até a tela toda */}
        <div className="hero__shot">
          <div className="hero__shot-img">
            <Photo
              slug="ensaio-praia-danca"
              alt="Casal dança à beira-mar no fim de tarde em São Luís — ensaio do Studio Leandro"
              sizes="100vw"
              eager
              quality={90}
              focus="46% 50%"
            />
            {slides.map((p, i) => (
              <div key={p.id} className="hero__slide" data-on={slide === i + 1 ? "" : undefined} aria-hidden={slide !== i + 1}>
                <SiteImage photo={p} sizes="(max-width: 900px) 80vw, 40vw" quality={80} />
              </div>
            ))}
          </div>
          <div className="hero__shade" aria-hidden />
        </div>

        <div className="hero__lens hero__lens--glare" aria-hidden>
          <div className="lens-par">
            <div className="lens__glare" />
          </div>
        </div>

        <div className="hero__copy container">
          <p className="hero__chip glass hero__fade">
            <CameraIcon width={16} height={16} />
            Studio · luz natural · São Luís – MA
          </p>
          <h1 className="hero__title display">
            <span className="hero__line">
              <span>Capturamos</span>
            </span>
            <span className="hero__line">
              <span>
                o que <em className="sunlit">importa.</em>
              </span>
            </span>
          </h1>
          <p className="hero__sub hero__fade">
            Casamentos civis, ensaios, aniversários, corridas e shows<span className="hero__sub-more">. Fotografia com a sensibilidade de quem sabe que cada segundo conta</span>.
          </p>
          <div className="hero__actions hero__fade">
            <button className="btn btn--ink" onClick={() => scrollToTarget("#portfolio")}>
              Ver portfólio <ArrowRight width={18} height={18} />
            </button>
            <a className="btn-ghost" href={whatsappUrl()} target="_blank" rel="noreferrer">
              <span className="btn-ghost__icon glass">
                <WhatsappIcon width={20} height={20} />
              </span>
              <span className="hero__ghost-label">Agendar pelo WhatsApp</span>
            </a>
          </div>
        </div>

        <ul className="hero__social" aria-label="Redes sociais">
          <li>
            <a href={CONTACT.instagram[0].url} target="_blank" rel="noreferrer" aria-label="Instagram do studio">
              <InstagramIcon width={16} height={16} />
            </a>
          </li>
          <li>
            <a href={CONTACT.instagram[1].url} target="_blank" rel="noreferrer">
              IG
            </a>
          </li>
          <li>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">
              WA
            </a>
          </li>
        </ul>

        <div className="hero__dock">
        <ul className="hero__dock-in glass" aria-label="Diferenciais">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <span className="hero__dock-icon">
                <Icon width={20} height={20} />
              </span>
              <span>
                <b>{title}</b>
                <small>{text}</small>
              </span>
            </li>
          ))}
        </ul>
        </div>

        {/* quando a foto toma a tela: a frase da próxima cena */}
        <div className="hero__after container" aria-hidden>
          <p className="hero__after-chip glass--dark hero__after-fade">Ensaio na praia · São Luís – MA</p>
          <p className="hero__after-title display">
            <span className="hero__after-line">
              <span>Cada clique guarda</span>
            </span>
            <span className="hero__after-line">
              <span>
                uma história <em>inteira.</em>
              </span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

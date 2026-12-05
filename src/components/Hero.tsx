import { useEffect, useState } from "react";
import type { Photo } from "@/data/photos";
import heroCamera from "@/assets/hero-camera.webp";
import { RotatingBadge } from "./RotatingBadge";

/** Tempo da abertura (diafragma) antes do hero começar a animar */
const INTRO = 1.25;
const INTERVAL = 5200;

function enter(delay: number, name = "blur-in", duration = 1.1) {
  return {
    animation: `${name} ${duration}s cubic-bezier(.16,1,.3,1) ${INTRO + delay}s both`,
  };
}

/** Posição de cada carta na pilha, conforme a distância até a carta da frente */
function cardStyle(offset: number, total: number) {
  if (offset === 0)
    return { transform: "translate3d(0,0,0) rotate(0deg) scale(1)", opacity: 1, zIndex: 30 };
  if (offset === 1)
    return {
      transform: "translate3d(-10%,3%,0) rotate(-7deg) scale(.9)",
      opacity: 1,
      zIndex: 20,
    };
  if (offset === 2)
    return {
      transform: "translate3d(10%,5%,0) rotate(6deg) scale(.84)",
      opacity: 1,
      zIndex: 10,
    };
  if (offset === total - 1)
    // a carta que acabou de sair voa para a esquerda
    return {
      transform: "translate3d(-75%,-4%,0) rotate(-18deg) scale(.96)",
      opacity: 0,
      zIndex: 40,
    };
  return { transform: "translate3d(0,8%,0) rotate(0deg) scale(.78)", opacity: 0, zIndex: 0 };
}

function HeroStack({ slides }: { slides: Photo[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [started, setStarted] = useState(false);
  const total = slides.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setStarted(true), INTRO * 1000 + 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!started || paused) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % total), INTERVAL);
    return () => clearTimeout(t);
  }, [started, paused, index, total]);

  const current = slides[index]!;

  return (
    <div
      className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px]"
      style={enter(0.35, "blur-in", 1.4)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <button
        type="button"
        onClick={() => setIndex((i) => (i + 1) % total)}
        aria-label="Ver próxima fotografia em destaque"
        className="relative block aspect-[4/5] w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-signature"
      >
        {slides.map((photo, i) => {
          const offset = (i - index + total) % total;
          return (
            <figure
              key={photo.id}
              className="absolute inset-0 overflow-hidden rounded-[3px] bg-ink-3 shadow-[0_40px_80px_-30px_var(--shadow-strong)] ring-1 ring-ivory/10 transition-[transform,opacity] duration-[1200ms] ease-[var(--ease-out-expo)]"
              style={cardStyle(offset, total)}
              aria-hidden={offset !== 0}
            >
              <img
                key={offset === 0 ? `${photo.id}-${index}` : photo.id}
                src={photo.src}
                alt={offset === 0 ? photo.alt : ""}
                loading={i < 2 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                decoding="async"
                className="h-full w-full object-cover"
                style={{
                  objectPosition: photo.focus ?? "50% 50%",
                  ...(offset === 0 && started
                    ? { animation: `ken-burns ${INTERVAL + 1400}ms linear both` }
                    : {}),
                }}
              />
              <span
                className="absolute inset-0 bg-ink transition-opacity duration-1000"
                style={{ opacity: offset === 0 ? 0 : 0.55 }}
              />
            </figure>
          );
        })}
      </button>

      {/* Legenda + progresso */}
      <div className="relative mt-8 flex items-end justify-between gap-6">
        <div key={current.id} className="min-w-0" style={{ animation: "blur-in .9s ease both" }}>
          <span className="eyebrow !text-signature">{current.category}</span>
          <p className="text-display mt-1.5 truncate text-2xl text-ivory italic">{current.title}</p>
        </div>
        <span className="text-display shrink-0 text-lg text-stone tabular-nums">
          <span className="text-ivory">{String(index + 1).padStart(2, "0")}</span>
          <span className="mx-1.5 opacity-50">/</span>
          {String(total).padStart(2, "0")}
        </span>
      </div>
      <div
        className="mt-4 grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
        aria-hidden
      >
        {slides.map((p, i) => (
          <span key={p.id} className="h-px overflow-hidden bg-ivory/15">
            <span
              key={i === index ? `p-${index}` : p.id}
              className="block h-full origin-left bg-signature"
              style={
                i < index
                  ? { transform: "scaleX(1)" }
                  : i === index && started
                    ? {
                        animation: `progress-fill ${INTERVAL}ms linear both`,
                        animationPlayState: paused ? "paused" : "running",
                      }
                    : { transform: "scaleX(0)" }
              }
            />
          </span>
        ))}
      </div>

      <RotatingBadge className="absolute -top-10 -right-6 hidden h-32 w-32 sm:grid lg:-right-14 lg:h-36 lg:w-36" />
    </div>
  );
}

export function Hero({ photos }: { photos: Photo[] }) {
  return (
    <section
      id="inicio"
      className="theme-stage grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink"
    >
      {/* Fundo fotográfico: a imagem é escura por natureza, então a hero fica sempre no tom noturno (theme-stage), nos dois temas */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <img
          src={heroCamera}
          alt=""
          width={1672}
          height={941}
          fetchPriority="high"
          className="h-full w-full object-cover object-[78%_55%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/65 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </div>
      {/* Atmosfera */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_78%_42%,color-mix(in_oklab,var(--color-signature)_13%,transparent),transparent_70%)]"
        aria-hidden
      />
      <span
        className="font-script pointer-events-none absolute -bottom-[0.18em] left-1/2 -z-10 -translate-x-1/2 text-[clamp(8rem,24vw,24rem)] whitespace-nowrap text-ivory/[0.025] select-none"
        aria-hidden
        style={enter(0.6, "blur-in", 2)}
      >
        Photografia
      </span>

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-16 px-5 pt-36 pb-24 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:pt-44 lg:pb-28">
        <div>
          <h1 className="text-display mt-8 text-[clamp(3rem,7.6vw,7.4rem)] leading-[0.95] text-ivory">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="block" style={enter(0.08, "line-up", 1.3)}>
                Momentos que
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="block italic" style={enter(0.18, "line-up", 1.3)}>
                merecem ser
              </span>
            </span>
            <span
              className="font-script mt-1 block pr-4 pb-[0.12em] text-[1.18em] leading-[0.95] text-signature"
              style={enter(0.55, "script-draw", 1.8)}
            >
              eternizados.
            </span>
          </h1>

          <p
            className="mt-8 max-w-md text-[1.05rem] leading-relaxed text-stone sm:text-lg"
            style={enter(0.75)}
          >
            Fotografia profissional para esportes, eventos e histórias que merecem ser lembradas.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4" style={enter(0.9)}>
            <a href="#esportes" className="btn btn-outline">
              Explorar portfólio
            </a>
          </div>

          <div className="mt-16 hidden items-center gap-5 text-stone sm:flex" style={enter(1.1)}>
            <span className="relative block h-12 w-px overflow-hidden bg-ivory/10" aria-hidden>
              <span
                className="absolute inset-0 bg-signature"
                style={{ animation: "scroll-cue 2.4s cubic-bezier(.76,0,.24,1) infinite" }}
              />
            </span>
            <span className="eyebrow">Role para explorar</span>
          </div>
        </div>

        <HeroStack slides={photos} />
      </div>
    </section>
  );
}

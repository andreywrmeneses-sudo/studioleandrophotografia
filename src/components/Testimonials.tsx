import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export type TestimonialItem = {
  quote: string;
  name?: string;
  context: string;
};

const INTERVAL = 6500;

export function Testimonials({ items }: { items: TestimonialItem[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = items.length;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % total), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, total]);

  const go = (i: number) => setIndex(((i % total) + total) % total);
  const item = items[index]!;

  return (
    <Reveal
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span
        className="text-display pointer-events-none absolute -top-20 -left-3 text-[11rem] leading-none text-signature/20 select-none sm:-top-28 sm:-left-6 sm:text-[14rem]"
        aria-hidden
      >
        “
      </span>

      <figure className="relative min-h-[15rem] pt-6 sm:min-h-[13rem] sm:pt-8" aria-live="polite">
        <blockquote
          key={index}
          className="text-display text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.12] text-foreground italic"
          style={{ animation: "blur-in .9s cubic-bezier(.16,1,.3,1) both" }}
        >
          {item.quote}
        </blockquote>
        <figcaption
          key={`c-${index}`}
          className="mt-8 flex items-center gap-4"
          style={{ animation: "blur-in .9s cubic-bezier(.16,1,.3,1) .12s both" }}
        >
          <span className="h-px w-10 bg-brand" aria-hidden />
          <span className="eyebrow">
            {item.name ? `${item.name} · ` : ""}
            {item.context}
          </span>
        </figcaption>
      </figure>

      <div className="mt-12 flex flex-wrap items-center gap-6">
        <div className="flex gap-3">
          <button
            type="button"
            className="arrow-btn"
            aria-label="Depoimento anterior"
            onClick={() => go(index - 1)}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="arrow-btn"
            aria-label="Próximo depoimento"
            onClick={() => go(index + 1)}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="flex flex-1 gap-2">
          {items.map((t, i) => (
            <button
              key={t.quote}
              type="button"
              onClick={() => go(i)}
              aria-label={`Ver depoimento ${i + 1}`}
              aria-current={i === index}
              className="group relative h-6 flex-1"
            >
              <span className="absolute inset-x-0 top-1/2 h-px bg-foreground/15" />
              <span
                key={i === index ? `on-${index}` : t.quote}
                className="absolute inset-x-0 top-1/2 h-px origin-left bg-brand"
                style={
                  i < index
                    ? { transform: "scaleX(1)" }
                    : i === index
                      ? {
                          animation: `progress-fill ${INTERVAL}ms linear both`,
                          animationPlayState: paused ? "paused" : "running",
                        }
                      : { transform: "scaleX(0)" }
                }
              />
            </button>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

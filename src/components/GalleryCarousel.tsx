import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import type { Photo } from "@/data/photos";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";

type Variant = "portrait" | "tall" | "wide";

const widths: Record<Variant, string> = {
  portrait: "w-[74%] sm:w-[42%] lg:w-[24%]",
  tall: "w-[80%] sm:w-[48%] lg:w-[31%]",
  wide: "w-[84%] sm:w-[56%] lg:w-[38%]",
};

const ratios: Record<Variant, string> = {
  portrait: "aspect-[3/4]",
  tall: "aspect-[4/5]",
  wide: "aspect-[4/5]",
};

export function GalleryCarousel({
  photos,
  variant = "portrait",
  autoplay = false,
  step = 1,
  label,
}: {
  photos: Photo[];
  variant?: Variant;
  autoplay?: boolean;
  /** quantas fotos avançam por clique nas setas */
  step?: number;
  label: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const total = photos.length;

  const scrollTo = useCallback(
    (i: number) => {
      const track = trackRef.current;
      if (!track) return;
      const index = ((i % total) + total) % total;
      const child = track.children[index] as HTMLElement | undefined;
      if (!child) return;
      track.scrollTo({ left: child.offsetLeft - track.offsetLeft, behavior: "smooth" });
      setActive(index);
    },
    [total],
  );

  // Descobre qual foto está mais à esquerda (a "ativa")
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const items = Array.from(track.children) as HTMLElement[];
        const max = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= max - 4) {
          setActive(items.length - 1);
          return;
        }
        let best = 0;
        let bestD = Infinity;
        items.forEach((el, i) => {
          const d = Math.abs(el.offsetLeft - track.offsetLeft - track.scrollLeft);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        setActive(best);
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!autoplay || paused || lightbox !== null || dragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => scrollTo(active + 1), 4800);
    return () => clearTimeout(t);
  }, [autoplay, paused, active, scrollTo, lightbox, dragging]);

  // Arrastar com o mouse (no toque, o scroll nativo já resolve)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    drag.current = {
      active: true,
      startX: e.clientX,
      startLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const track = trackRef.current;
    if (!d.active || !track) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      setDragging(true);
    }
    if (d.moved) track.scrollLeft = d.startLeft - dx;
  };
  const endDrag = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (d.moved) {
      setDragging(false);
      // volta a encaixar na foto mais próxima
      requestAnimationFrame(() => scrollTo(active));
    }
  };

  const progress = total > 1 ? active / (total - 1) : 1;

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        endDrag();
      }}
      aria-roledescription="carrossel"
      aria-label={label}
    >
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className={`flex gap-4 overflow-x-auto pr-5 pb-1 select-none sm:gap-6 sm:pr-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          dragging ? "cursor-grabbing snap-none" : "cursor-grab snap-x snap-mandatory"
        }`}
      >
        {photos.map((photo, i) => (
          <Reveal
            key={photo.id}
            as="figure"
            delay={Math.min(i, 4) * 90}
            className={`group relative shrink-0 snap-start ${widths[variant]}`}
          >
            <button
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`Ampliar fotografia: ${photo.alt}`}
              className={`relative block w-full overflow-hidden rounded-[3px] bg-ink-3 ${ratios[variant]} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signature`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className={`h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06] `}
                style={{ objectPosition: photo.focus ?? "50% 50%" }}
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
              <span className="pointer-events-none absolute top-4 right-4 grid h-10 w-10 scale-75 place-items-center rounded-full bg-signature text-on-signature opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-100">
                <Plus className="h-4 w-4" />
              </span>
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-left">
                <span className="min-w-0">
                  <span className="eyebrow block !text-signature">{photo.category}</span>
                  <span className="text-subtitle mt-1.5 block text-xl text-white sm:text-2xl">
                    {photo.title}
                  </span>
                </span>
                <span className="text-display shrink-0 text-sm text-ivory/60 italic">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <div className="mt-9 flex items-center gap-5 pr-5 sm:pr-8">
        <button
          type="button"
          aria-label="Fotografia anterior"
          onClick={() => scrollTo(active - step)}
          className="arrow-btn"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Próxima fotografia"
          onClick={() => scrollTo(active + step)}
          className="arrow-btn"
        >
          <ArrowRight className="h-4 w-4" />
        </button>

        <div className="relative ml-2 h-px flex-1 bg-foreground/15" aria-hidden>
          <span
            className="absolute inset-y-0 left-0 w-full origin-left bg-brand transition-transform duration-700 ease-[var(--ease-out-expo)]"
            style={{ transform: `scaleX(${Math.max(0.06, progress)})` }}
          />
        </div>

        <span className="text-display text-lg text-muted-foreground tabular-nums">
          <span className="text-foreground">{String(active + 1).padStart(2, "0")}</span>
          <span className="mx-1.5 opacity-50">/</span>
          {String(total).padStart(2, "0")}
        </span>
      </div>

      <Lightbox
        photos={photos}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onIndexChange={setLightbox}
      />
    </div>
  );
}

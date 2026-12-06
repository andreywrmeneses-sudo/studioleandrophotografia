import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Photo } from "@/data/photos";

/**
 * Janela de zoom das fotos. Não usa createPortal de propósito: importar `react-dom` direto no
 * código do site faz o empacotador de produção dividir o servidor em arquivos que se importam em
 * ciclo ("__exportAll is not a function"). É `fixed` e fica fora de elementos com transformação.
 */
export function Lightbox({
  photos,
  index,
  onClose,
  onIndexChange,
}: {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const open = index !== null;
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const next = useCallback(
    () => index !== null && onIndexChange((index + 1) % photos.length),
    [index, onIndexChange, photos.length],
  );
  const prev = useCallback(
    () => index !== null && onIndexChange((index - 1 + photos.length) % photos.length),
    [index, onIndexChange, photos.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, next, prev, onClose]);

  if (!mounted || !open) return null;
  const photo = photos[index];
  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title ?? photo.alt}
      className="theme-ink fixed inset-0 z-[120] flex flex-col bg-ink/97 backdrop-blur-xl"
      style={{ animation: "blur-in .4s ease both" }}
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-5 sm:px-8">
        <span className="text-display text-lg text-stone tabular-nums">
          <span className="text-ivory">{String(index + 1).padStart(2, "0")}</span>
          <span className="mx-1.5 opacity-50">/</span>
          {String(photos.length).padStart(2, "0")}
        </span>
        <button
          ref={closeRef}
          type="button"
          aria-label="Fechar"
          onClick={onClose}
          className="arrow-btn"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24">
        <button
          type="button"
          aria-label="Foto anterior"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          className="arrow-btn absolute left-4 z-10 hidden sm:grid sm:left-8"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <figure
          key={photo.id}
          className="flex h-full max-h-full flex-col items-center justify-center"
          onClick={(e) => e.stopPropagation()}
          style={{ animation: "blur-in .55s cubic-bezier(.16,1,.3,1) both" }}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            className="max-h-[calc(100svh-15rem)] w-auto max-w-full rounded-[3px] object-contain shadow-[0_40px_120px_-30px_var(--shadow-strong)]"
          />
          <figcaption className="mt-5 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 text-center">
            <span className="eyebrow !text-signature">{photo.category}</span>
            <span className="text-subtitle text-xl text-ivory italic">
              {photo.title ?? photo.alt}
            </span>
          </figcaption>
        </figure>

        <button
          type="button"
          aria-label="Próxima foto"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          className="arrow-btn absolute right-4 z-10 hidden sm:grid sm:right-8"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div
        className="flex justify-center gap-2 overflow-x-auto px-5 py-5 [scrollbar-width:none]"
        onClick={(e) => e.stopPropagation()}
      >
        {photos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-label={`Ver fotografia ${i + 1}`}
            aria-current={i === index}
            onClick={() => onIndexChange(i)}
            className={`h-14 w-11 shrink-0 overflow-hidden rounded-[2px] transition-all duration-500 ${
              i === index
                ? "opacity-100 ring-1 ring-signature ring-offset-2 ring-offset-ink"
                : "opacity-35 hover:opacity-80"
            }`}
          >
            <img src={p.src} alt="" className="h-full w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";

import { lockScroll } from "@/components/effects/SmoothScroll";
import { ArrowLeft, ArrowRight, CloseIcon } from "@/components/ui/Icons";
import type { SitePhoto } from "@/lib/site-photos";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** Visualizador em tela cheia: setas, teclado e arrastar com o dedo. */
export function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: SitePhoto[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const n = items.length;
  const go = useCallback((d: number) => onIndex((index + d + n) % n), [index, n, onIndex]);
  const item = items[index];

  useEffect(() => {
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    box.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [go, onClose]);

  useGSAP(() => {
    if (!box.current || prefersReducedMotion()) return;
    gsap.fromTo(box.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
  });

  if (!item) return null;

  return (
    <div
      className="lb"
      ref={box}
      role="dialog"
      aria-modal="true"
      aria-label="Foto ampliada"
      tabIndex={-1}
      onPointerDown={(e) => (start.current = e.clientX)}
      onPointerUp={(e) => {
        if (start.current === null) return;
        const dx = e.clientX - start.current;
        start.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <button className="lb__close glass--dark" onClick={onClose} aria-label="Fechar">
        <CloseIcon />
      </button>
      <figure className="lb__fig" key={item.id}>
        <div className="lb__img">
          <Image src={item.src} alt={item.alt} fill sizes="100vw" quality={90} style={{ objectFit: "contain" }} draggable={false} />
        </div>
        <figcaption>
          <span>{item.category}</span> {item.title || item.alt}
          {item.caption ? <em> — {item.caption}</em> : null}
        </figcaption>
      </figure>
      {n > 1 && (
        <div className="lb__nav">
          <button className="glass--dark" onClick={() => go(-1)} aria-label="Foto anterior">
            <ArrowLeft />
          </button>
          <span>
            {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          <button className="glass--dark" onClick={() => go(1)} aria-label="Próxima foto">
            <ArrowRight />
          </button>
        </div>
      )}
    </div>
  );
}

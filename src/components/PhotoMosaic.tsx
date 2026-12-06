import { useState } from "react";
import { Plus } from "lucide-react";
import type { Photo } from "@/data/photos";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";

/** Galeria em colunas (masonry) — cada foto mantém sua proporção original. */
export function PhotoMosaic({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <div className="columns-2 gap-3 sm:gap-5 lg:columns-3">
        {photos.map((photo, i) => (
          <Reveal key={photo.id} delay={(i % 3) * 110} className="mb-3 break-inside-avoid sm:mb-5">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ampliar fotografia: ${photo.alt}`}
              className="group relative block w-full overflow-hidden rounded-[3px] bg-paper-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signature"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-[transform,filter] duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              {photo.featured && (
                <span className="absolute top-3 left-3 bg-signature px-2.5 py-1 text-[9px] font-bold tracking-[0.24em] text-on-signature uppercase">
                  Destaque
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-3 p-4 text-left opacity-0 transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100 sm:p-5">
                <span className="min-w-0">
                  <span className="eyebrow block !text-signature">{photo.category}</span>
                  <span className="text-subtitle mt-1 block text-lg text-white sm:text-xl">
                    {photo.title}
                  </span>
                </span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-signature text-on-signature">
                  <Plus className="h-4 w-4" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <Lightbox
        photos={photos}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
      />
    </>
  );
}

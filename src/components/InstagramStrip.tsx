import { ArrowUpRight, Instagram } from "lucide-react";
import { CONTACT, type Photo } from "@/data/photos";
import { Marquee } from "./Marquee";
import { Reveal } from "./Reveal";

export function InstagramStrip({ photos }: { photos: Photo[] }) {
  return (
    <section aria-label="Instagram" className="overflow-hidden bg-ink-2 py-20 sm:py-24">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <Reveal>
          <span className="eyebrow flex items-center gap-3">
            <Instagram className="h-4 w-4 text-signature" />
            Siga no Instagram
          </span>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer noopener"
            className="text-display mt-4 block text-[clamp(2.2rem,4.5vw,3.75rem)] text-ivory transition-colors hover:text-signature"
          >
            {CONTACT.instagramLabel}
          </a>
        </Reveal>
        <Reveal delay={120}>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-outline btn-sm"
          >
            Ver perfil completo
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>

      <Marquee speed={55} className="mt-12">
        {photos.map((p) => (
          <a
            key={p.id}
            href={CONTACT.instagram}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Ver no Instagram: ${p.alt}`}
            className="group relative mr-3 block h-56 w-44 shrink-0 overflow-hidden rounded-[3px] sm:mr-4 sm:h-72 sm:w-56"
          >
            <img
              src={p.src}
              alt=""
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110`}
              style={{ objectPosition: p.focus ?? "50% 50%" }}
            />
            <span className="absolute inset-0 grid place-items-center bg-ink/55 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <Instagram className="h-7 w-7 text-signature" strokeWidth={1.5} />
            </span>
          </a>
        ))}
      </Marquee>
    </section>
  );
}

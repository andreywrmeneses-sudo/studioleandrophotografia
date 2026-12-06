import { Plus } from "lucide-react";
import type { Photo } from "@/data/photos";
import { useInView } from "@/hooks/use-in-view";

/** Foto clicável que abre como cortina ao entrar na tela. */
export function PhotoTile({
  photo,
  onOpen,
  className = "",
  ratio = "",
  delay = 0,
  sizes,
  eager = false,
}: {
  photo: Photo;
  onOpen: () => void;
  className?: string;
  /** ex.: "aspect-[2/3]" — vazio mantém a proporção original */
  ratio?: string;
  delay?: number;
  sizes?: string;
  eager?: boolean;
}) {
  const [ref, shown] = useInView<HTMLButtonElement>();

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={`Ampliar fotografia: ${photo.alt}`}
      data-reveal=""
      data-shown={shown ? "" : undefined}
      className={`group relative block w-full overflow-hidden rounded-[3px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signature ${ratio} ${className}`}
    >
      <span
        className={`reveal-mask block overflow-hidden bg-ink-3 ${ratio ? "absolute inset-0" : "relative"}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        <span
          className="reveal-mask-inner block h-full w-full"
          style={{ transitionDelay: `${delay}ms` }}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            style={ratio ? { objectPosition: photo.focus ?? "50% 50%" } : undefined}
            className={`block w-full transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05] ${
              ratio ? "h-full object-cover" : "h-auto"
            }`}
          />
        </span>
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
          <span className="min-w-0 translate-y-1 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-y-0">
            <span className="eyebrow block !text-signature">{photo.category}</span>
            <span className="text-subtitle mt-1 block text-lg text-white sm:text-2xl">
              {photo.title}
            </span>
          </span>
          <span className="grid h-10 w-10 shrink-0 scale-75 place-items-center rounded-full bg-signature text-on-signature opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-100">
            <Plus className="h-4 w-4" />
          </span>
        </span>
      </span>
    </button>
  );
}

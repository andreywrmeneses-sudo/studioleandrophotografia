import Image from "next/image";

import type { SitePhoto } from "@/lib/site-photos";

/**
 * Foto vinda do banco (Supabase) ou da reserva local. Ocupa o quadro do pai
 * (que define o tamanho/proporção) e é otimizada pelo Next para cada tela.
 */
export function SiteImage({
  photo,
  sizes,
  className = "",
  eager,
  quality = 80,
  alt,
}: {
  photo: SitePhoto;
  sizes: string;
  className?: string;
  eager?: boolean;
  quality?: 70 | 80 | 90;
  alt?: string;
}) {
  return (
    <div className={`ph ${className}`}>
      <Image
        src={photo.src}
        alt={alt ?? photo.alt}
        fill
        sizes={sizes}
        quality={quality}
        placeholder={photo.blur ? "blur" : "empty"}
        blurDataURL={photo.blur}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        style={photo.focus ? { objectPosition: photo.focus } : undefined}
        draggable={false}
      />
    </div>
  );
}

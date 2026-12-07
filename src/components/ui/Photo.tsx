import Image from "next/image";
import type { CSSProperties } from "react";

import { photo, type PhotoSlug } from "@/data/photos";

interface Props {
  slug: PhotoSlug;
  alt: string;
  /** `sizes` do next/image — diga quanto da tela a foto ocupa */
  sizes: string;
  className?: string;
  imgClassName?: string;
  focus?: string;
  /** a foto principal da página (carrega antes de tudo) */
  eager?: boolean;
  quality?: 70 | 80 | 90;
  style?: CSSProperties;
}

/**
 * Foto real do portfólio, servida pelo otimizador do Next (AVIF/WebP no
 * tamanho certo para cada tela) com o borrão da própria foto enquanto carrega.
 */
export function Photo({ slug, alt, sizes, className = "", imgClassName = "", focus, eager, quality = 90, style }: Props) {
  const p = photo(slug);
  return (
    <div className={`ph ${className}`} style={style}>
      <Image
        src={p.src}
        alt={alt}
        width={p.width}
        height={p.height}
        sizes={sizes}
        quality={quality}
        placeholder="blur"
        blurDataURL={p.blur}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className={imgClassName}
        style={focus ? { objectPosition: focus } : undefined}
        draggable={false}
      />
    </div>
  );
}

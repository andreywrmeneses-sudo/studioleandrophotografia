import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";

type Variant = "up" | "fade" | "left" | "right" | "zoom";

/** Revela o conteúdo ao entrar na tela (subindo, esmaecendo, de lado ou com zoom). */
export function Reveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
  as: Tag = "div",
  style,
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  variant?: Variant;
  className?: string;
  as?: ElementType;
  style?: CSSProperties;
} & Omit<HTMLAttributes<HTMLElement>, "className" | "style" | "children">) {
  const [ref, shown] = useInView<HTMLDivElement>();

  return (
    <Tag
      {...rest}
      ref={ref}
      className={`reveal ${className}`}
      data-variant={variant}
      data-shown={shown ? "" : undefined}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}

/** Imagem que abre como uma cortina, com leve zoom de dentro para fora. */
export function RevealImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  maskClassName = "",
  objectPosition,
  delay = 0,
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** classes da camada que "abre" (ex.: um fundo que deve aparecer junto com a foto) */
  maskClassName?: string;
  /** enquadramento da foto, no formato do CSS object-position (ex.: "50% 20%") */
  objectPosition?: string | undefined;
  delay?: number;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  const [ref, shown] = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      data-reveal=""
      data-shown={shown ? "" : undefined}
    >
      <div
        className={`reveal-mask absolute inset-0 ${maskClassName}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
          style={{ transitionDelay: `${delay}ms`, ...(objectPosition ? { objectPosition } : {}) }}
        />
      </div>
    </div>
  );
}

/** Título que sobe palavra por palavra. Use `accent` para a parte em script ciano. */
export function SplitText({
  text,
  accent,
  as: Tag = "h2",
  className = "",
  accentClassName = "",
  delay = 0,
  stagger = 55,
}: {
  text: string;
  accent?: string | undefined;
  as?: ElementType;
  className?: string;
  accentClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const [ref, shown] = useInView<HTMLHeadingElement>();
  const words = text.split(" ").filter(Boolean);

  return (
    <Tag ref={ref} className={className} data-split="" data-shown={shown ? "" : undefined}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="split-word">
          <span style={{ transitionDelay: `${delay + i * stagger}ms` }}>{w}</span>
          {i < words.length - 1 || accent ? " " : ""}
        </span>
      ))}
      {/* a palavra em script também quebra de linha, uma palavra por vez (senão estoura no celular) */}
      {accent && (
        <span className="mt-1 block">
          {accent
          .split(" ")
          .filter(Boolean)
          .map((w, i, all) => (
            <span key={`a-${w}-${i}`} className="split-word split-word--script">
              <span
                className={`font-script text-brand ${accentClassName}`}
                style={{ transitionDelay: `${delay + (words.length + i) * stagger}ms` }}
              >
                {w}
              </span>
              {i < all.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      )}
    </Tag>
  );
}

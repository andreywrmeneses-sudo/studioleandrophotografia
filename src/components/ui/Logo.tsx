import { LOGO } from "@/data/photos";

/**
 * A logo oficial (coroa + câmera + "Studio Leandro photografia") usada como
 * máscara: assim ela assume a cor do contexto — tinta na areia, ciano no
 * escuro — sem perder a forma original.
 */
export function Logo({ className = "", label = "Studio Leandro Photografia" }: { className?: string; label?: string }) {
  return (
    <span
      role="img"
      aria-label={label}
      className={`logo ${className}`}
      style={{
        aspectRatio: `${LOGO.width} / ${LOGO.height}`,
        WebkitMaskImage: `url(${LOGO.src})`,
        maskImage: `url(${LOGO.src})`,
      }}
    />
  );
}

import logo from "@/assets/logo.webp";

/**
 * Logo do studio pintado com a cor de destaque do tema
 * (ciano à noite, dourado de dia). O arquivo serve só como máscara.
 */
export function Logo({ className = "" }: { className?: string }) {
  const mask = `url(${logo}) center / contain no-repeat`;

  return (
    <span
      role="img"
      aria-label="Studio Leandro Photografia"
      className={`inline-block aspect-[786/522] bg-signature align-middle ${className}`}
      style={{ mask, WebkitMask: mask }}
    />
  );
}

import { Aperture } from "lucide-react";

/**
 * Abertura do site: o diafragma gira e a cortina sobe.
 * Só CSS — não bloqueia a página nem depende do JavaScript carregar.
 */
export function Intro() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[200] grid place-items-center bg-ink"
      style={{ animation: "intro-lift 1.75s cubic-bezier(.76,0,.24,1) forwards" }}
    >
      <div className="flex flex-col items-center gap-7">
        <Aperture
          className="h-16 w-16 text-signature"
          strokeWidth={0.9}
          style={{ animation: "intro-aperture 1.3s cubic-bezier(.16,1,.3,1) both" }}
        />
        <div
          className="flex flex-col items-center gap-2"
          style={{ animation: "intro-fade 1.35s ease both" }}
        >
          <span className="font-script text-4xl text-ivory">Leandro</span>
          <span className="eyebrow !text-[10px]">Studio · Photografia</span>
        </div>
      </div>
    </div>
  );
}

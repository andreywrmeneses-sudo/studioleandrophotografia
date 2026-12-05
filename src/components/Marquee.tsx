import type { ReactNode } from "react";

/** Faixa que desliza infinitamente. O conteúdo é duplicado para emendar sem corte. */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className = "",
  pauseOnHover = true,
}: {
  children: ReactNode;
  /** segundos para percorrer metade da faixa */
  speed?: number;
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div className={`group relative flex overflow-hidden ${className}`}>
      <div
        className={`marquee-track flex w-max shrink-0 items-center ${
          pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""
        }`}
        style={{
          animation: `marquee ${speed}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

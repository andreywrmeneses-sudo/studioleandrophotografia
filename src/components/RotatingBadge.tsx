import { useId } from "react";
import { Aperture } from "lucide-react";

/** Selo circular com texto girando — assinatura do studio. */
export function RotatingBadge({
  text = "Studio Leandro Photografia ✦ São Luís ✦ ",
  className = "",
  tone = "light",
}: {
  text?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  const id = useId().replace(/:/g, "");
  const color = tone === "light" ? "var(--color-ivory)" : "var(--color-ink)";

  return (
    <div className={`grid place-items-center ${className}`} aria-hidden>
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        style={{ animation: "spin-slow 22s linear infinite" }}
      >
        <defs>
          <path id={`c-${id}`} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text
          fill={color}
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 13.2,
            fontWeight: 600,
            letterSpacing: "0.34em",
            textTransform: "uppercase",
          }}
        >
          <textPath href={`#c-${id}`} textLength={486} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="grid h-[38%] w-[38%] place-items-center rounded-full bg-signature text-on-signature">
        <Aperture className="h-1/2 w-1/2" strokeWidth={1.5} />
      </span>
    </div>
  );
}

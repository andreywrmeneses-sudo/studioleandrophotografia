import { Moon, Sun } from "lucide-react";
import { getTheme, setTheme } from "@/lib/theme";

/** Alterna entre a versão diurna (dourado) e a noturna (ciano). */
export function ThemeToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTheme(getTheme() === "day" ? "night" : "day", {
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
        });
      }}
      aria-label="Alternar entre a versão diurna e a noturna"
      title="Diurno / Noturno"
      className={`group relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border border-ivory/15 text-ivory transition-colors duration-500 hover:border-signature hover:text-signature focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signature ${className}`}
    >
      {/* Noturno mostra a lua; diurno mostra o sol */}
      <Moon
        className="absolute h-[18px] w-[18px] transition-all duration-700 ease-[var(--ease-out-expo)] day:rotate-90 day:scale-0 day:opacity-0"
        strokeWidth={1.6}
        aria-hidden
      />
      <Sun
        className="absolute h-[18px] w-[18px] scale-0 -rotate-90 opacity-0 transition-all duration-700 ease-[var(--ease-out-expo)] day:scale-100 day:rotate-0 day:opacity-100"
        strokeWidth={1.6}
        aria-hidden
      />
    </button>
  );
}

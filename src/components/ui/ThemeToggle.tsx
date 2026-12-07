"use client";

import { useSyncExternalStore } from "react";

import { getTheme, setTheme, type Theme } from "@/lib/theme";

const subscribe = (cb: () => void) => {
  window.addEventListener("themechange", cb);
  return () => window.removeEventListener("themechange", cb);
};

/** Botão sol/lua: alterna diurno ↔ noturno com a cortina circular. */
export function ThemeToggle() {
  // no servidor o tema ainda não é conhecido (o script do <head> decide antes de pintar)
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, () => null);
  const night = theme !== "day";

  return (
    <button
      type="button"
      className="theme-btn"
      aria-label={night ? "Mudar para a versão diurna" : "Mudar para a versão noturna"}
      title="Diurno / Noturno"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTheme(night ? "day" : "night", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
    >
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
        {night ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
          </>
        ) : (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        )}
      </svg>
    </button>
  );
}

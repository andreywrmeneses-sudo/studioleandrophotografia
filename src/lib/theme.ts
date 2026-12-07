export type Theme = "day" | "night";

export const THEME_KEY = "sl-theme";

/**
 * Roda no <head> antes da primeira pintura (sem piscar o tema errado).
 * Como no site anterior: abre no noturno; a escolha do visitante fica salva.
 */
export const THEME_BOOT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="day"&&t!=="night"){t="night";}document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","night");}})();`;

export function getTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "day" ? "day" : "night";
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

/** Troca o tema. Se o navegador permitir, o novo tema "abre" num círculo a partir do botão. */
export function setTheme(next: Theme, origin?: { x: number; y: number }) {
  const html = document.documentElement;
  const apply = () => {
    html.setAttribute("data-theme", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "day" ? "#f4efe8" : "#0d0c0b");
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* modo privado: só não salva */
    }
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as ViewTransitionDoc;

  if (doc.startViewTransition && !reduced) {
    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? 0;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = doc.startViewTransition(apply);
    transition.ready.then(() => {
      html.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 950, easing: "cubic-bezier(.76,0,.24,1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
    return;
  }

  html.classList.add("theme-fading");
  apply();
  window.setTimeout(() => html.classList.remove("theme-fading"), 700);
}

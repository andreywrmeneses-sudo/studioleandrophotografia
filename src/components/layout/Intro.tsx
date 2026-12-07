import { Logo } from "@/components/ui/Logo";

/**
 * Abertura do site (como no anterior): a marca aparece e a cortina sobe.
 * Só CSS — não depende do JavaScript carregar e nunca trava a página.
 */
export function Intro() {
  return (
    <div className="intro" aria-hidden>
      <div className="intro__in">
        <svg className="intro__iris" viewBox="0 0 100 100">
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d="M50 6 L78 22 L50 50 Z" transform={`rotate(${i * 60} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="44" />
        </svg>
        <Logo className="intro__logo" />
      </div>
    </div>
  );
}

/** Barra fina de progresso da leitura (CSS scroll-timeline). */
export function ScrollProgress() {
  return <div className="progress" aria-hidden />;
}

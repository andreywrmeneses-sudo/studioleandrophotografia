import { Logo } from "@/components/ui/Logo";
import { CONTACT, NAV, whatsappUrl } from "@/data/site";

export function Footer() {
  return (
    <footer className="ft">
      <div className="container">
        <div className="ft__top">
          <Logo className="ft__logo" />
          <nav className="ft__col" aria-label="Rodapé">
            <p>Navegar</p>
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="ft__col">
            <p>Instagram</p>
            {CONTACT.instagram.map((ig) => (
              <a key={ig.handle} href={ig.url} target="_blank" rel="noreferrer">
                {ig.handle}
              </a>
            ))}
          </div>
          <div className="ft__col">
            <p>Contato</p>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">
              WhatsApp {CONTACT.whatsappLabel}
            </a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <span>{CONTACT.city}</span>
          </div>
        </div>

        <p className="ft__giant display" aria-hidden>
          Leandro<span>.</span>
        </p>

        <div className="ft__bottom">
          <span>© {new Date().getFullYear()} Studio Leandro Photografia</span>
          <span>Capturamos o que importa.</span>
        </div>
      </div>
    </footer>
  );
}

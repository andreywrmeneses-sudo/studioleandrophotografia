import { ArrowUp, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT } from "@/data/photos";
import { NAV } from "@/data/nav";
import { WhatsAppIcon } from "./FloatingButtons";

const SERVICES = [
  { label: "Fotografia esportiva", href: "#esportes" },
  { label: "Casamentos e eventos", href: "#eventos" },
  { label: "Maratonas", href: "#portfolio" },
  { label: "Shows e festas", href: "#shows" },
  { label: "Ensaios no studio", href: "#studio" },
];

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-ink">
      <div className="hairline" aria-hidden />

      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 pt-20 pb-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
        <div>
          <Logo className="h-24" />
          <p className="text-subtitle mt-7 max-w-xs text-[1.7rem] leading-snug text-ivory">
            Fotografia que transforma momentos em{" "}
            <span className="font-script text-[1.25em] text-signature">memória.</span>
          </p>
          <div className="mt-8 flex gap-3">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram"
              className="arrow-btn !h-11 !w-11"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/${CONTACT.whatsappDigits}`}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="WhatsApp"
              className="arrow-btn !h-11 !w-11"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              aria-label="E-mail"
              className="arrow-btn !h-11 !w-11"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <nav aria-label="Navegação do rodapé">
          <p className="eyebrow !text-signature">Navegação</p>
          <ul className="mt-6 space-y-3">
            {NAV.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="link-line text-sm text-stone transition-colors hover:text-ivory"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Serviços">
          <p className="eyebrow !text-signature">Serviços</p>
          <ul className="mt-6 space-y-3">
            {SERVICES.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="link-line text-sm text-stone transition-colors hover:text-ivory"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow !text-signature">Contato</p>
          <ul className="mt-6 space-y-4 text-sm">
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-start gap-3 break-all text-stone transition-colors hover:text-ivory"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-signature" />
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${CONTACT.whatsappDigits}`}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-start gap-3 text-stone transition-colors hover:text-ivory"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-signature" />
                {CONTACT.whatsappLabel}
              </a>
            </li>
            <li>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-start gap-3 text-stone transition-colors hover:text-ivory"
              >
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-signature" />
                {CONTACT.instagramLabel}
              </a>
            </li>
            <li className="flex items-start gap-3 text-stone">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-signature" />
              {CONTACT.address}
            </li>
          </ul>
        </div>
      </div>

      {/* Assinatura */}
      <div
        className="pointer-events-none mx-auto max-w-[1440px] overflow-hidden px-5 sm:px-8"
        aria-hidden
      >
        <p className="font-script -mb-[0.32em] text-center text-[clamp(3.5rem,13vw,13rem)] leading-none whitespace-nowrap text-ivory/[0.05]">
          Leandro photografia
        </p>
      </div>

      <div className="relative border-t border-ivory/8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
          <p className="text-xs text-stone">
            © 2026 Studio Leandro Photografia. Todos os direitos reservados.
          </p>
          <a href="#inicio" className="link-line eyebrow !text-ivory hover:!text-signature">
            Voltar ao topo
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

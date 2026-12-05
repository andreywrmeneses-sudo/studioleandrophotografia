import { useEffect, useState } from "react";
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { CONTACT } from "@/data/photos";
import { NAV } from "@/data/nav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");

  // Some ao rolar para baixo, volta ao rolar para cima
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 520);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaca a seção visível no menu
  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector(n.href)).filter(
      (el): el is Element => !!el,
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        // No topo, o menu fica sobre a foto escura da abertura: usa sempre as cores noturnas
        // (senão, no tema diurno, o texto escuro some). Ao rolar, volta às cores do tema.
        className={`fixed inset-x-0 top-0 z-70 transition-transform duration-700 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${!scrolled && !open ? "theme-stage" : ""}`}
      >
        {/* Barra de contato */}
        <div
          className={`hidden overflow-hidden border-b border-ivory/8 bg-ink/80 backdrop-blur-md transition-[max-height,opacity] duration-500 lg:block ${
            scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
          }`}
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-8 py-2.5 text-[11px] tracking-[0.08em] text-stone">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-signature" />
              São Luís · Maranhão
            </span>
            <span className="eyebrow !text-[10px] text-stone/90">
              Capturando momentos <span className="mx-2 text-signature">✦</span> contando histórias
            </span>
            <span className="flex items-center gap-6">
              <a
                href={`https://wa.me/${CONTACT.whatsappDigits}`}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 transition-colors hover:text-signature"
              >
                <MessageCircle className="h-3.5 w-3.5 text-signature" />
                {CONTACT.whatsappLabel}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 transition-colors hover:text-signature"
              >
                <Mail className="h-3.5 w-3.5 text-signature" />
                {CONTACT.email.toLowerCase()}
              </a>
            </span>
          </div>
        </div>

        {/* Barra principal */}
        <div
          className={`transition-[background,border-color,padding] duration-500 ${
            scrolled || open
              ? "border-b border-ivory/8 bg-ink/88 py-3 backdrop-blur-xl backdrop-saturate-150"
              : "border-b border-transparent py-5"
          }`}
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8">
            <a
              href="#inicio"
              onClick={() => setOpen(false)}
              className="glass-pill relative z-10 inline-flex shrink-0 items-center rounded-full px-5 py-1.5 sm:px-6"
              aria-label="Studio Leandro Photografia — ir para o início"
            >
              <Logo
                className={`transition-all duration-500 ${scrolled ? "h-10" : "h-12 sm:h-14"}`}
              />
            </a>

            <nav aria-label="Navegação principal" className="hidden items-center gap-1 xl:flex">
              {NAV.map((item) => {
                const isActive = active === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`group relative px-3.5 py-2 text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors duration-300 ${
                      isActive ? "text-ivory" : "text-ivory/60 hover:text-ivory"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-signature transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                      aria-hidden
                    />
                  </a>
                );
              })}
            </nav>

            <div className="relative z-10 flex items-center gap-3">
              <ThemeToggle />
              <a href="#contato" className="btn btn-primary btn-sm hidden sm:inline-flex">
                Solicitar orçamento
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Fechar menu" : "Abrir menu"}
                aria-expanded={open}
                aria-controls="menu-mobile"
                className="group grid h-12 w-12 place-items-center rounded-full border border-ivory/15 text-ivory transition-colors hover:border-signature xl:hidden"
              >
                <span className="relative block h-3 w-5" aria-hidden>
                  <span
                    className={`absolute left-0 h-px w-5 bg-current transition-all duration-500 ${
                      open ? "top-1.5 rotate-45" : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 h-px bg-current transition-all duration-500 ${
                      open ? "top-1.5 w-5 -rotate-45" : "top-3 w-3.5 group-hover:w-5"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu mobile em tela cheia */}
      <div
        id="menu-mobile"
        className={`fixed inset-0 z-[65] bg-ink transition-[clip-path] duration-[900ms] ease-[var(--ease-in-out-quart)] xl:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        <div className="grain flex h-full flex-col justify-between overflow-y-auto px-6 pt-28 pb-10 sm:px-10">
          <nav aria-label="Navegação mobile">
            <ul>
              {NAV.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-ivory/8">
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className="group flex items-baseline gap-5 py-4 transition-transform duration-700 ease-[var(--ease-out-expo)]"
                    style={{
                      transform: open ? "translateY(0)" : "translateY(110%)",
                      transitionDelay: open ? `${180 + i * 60}ms` : "0ms",
                    }}
                  >
                    <span className="eyebrow !text-signature">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-display text-[2.4rem] text-ivory transition-colors group-hover:text-signature sm:text-5xl">
                      {item.label}
                    </span>
                    <ArrowUpRight className="ml-auto h-5 w-5 self-center text-stone transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-signature" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            className="mt-10 flex flex-col gap-5 transition-opacity duration-700"
            style={{ opacity: open ? 1 : 0, transitionDelay: open ? "650ms" : "0ms" }}
          >
            <a
              href="#contato"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="btn btn-primary w-full"
            >
              Solicitar orçamento
            </a>
            <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-stone">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noreferrer noopener"
                tabIndex={open ? 0 : -1}
                className="flex items-center gap-2 hover:text-signature"
              >
                <Instagram className="h-4 w-4 text-signature" />
                {CONTACT.instagramLabel}
              </a>
              <a
                href={`https://wa.me/${CONTACT.whatsappDigits}`}
                target="_blank"
                rel="noreferrer noopener"
                tabIndex={open ? 0 : -1}
                className="flex items-center gap-2 hover:text-signature"
              >
                <MessageCircle className="h-4 w-4 text-signature" />
                {CONTACT.whatsappLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

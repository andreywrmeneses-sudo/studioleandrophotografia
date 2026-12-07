"use client";

import { useEffect, useRef, useState } from "react";

import { lockScroll, scrollToTarget } from "@/components/effects/SmoothScroll";
import { ArrowUpRight, InstagramIcon, MailIcon, PinIcon, WhatsappIcon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { Photo } from "@/components/ui/Photo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CONTACT, NAV, whatsappUrl } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#inicio");
  const menu = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  /* some ao descer, volta ao subir — e ganha vidro depois da hero */
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > window.innerHeight * 0.9);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* item ativo conforme a seção na tela */
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  /* menu de tela cheia: cortina + links subindo */
  useGSAP(
    () => {
      const el = menu.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "apple" } })
        .set(el, { visibility: "visible" })
        .fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "iris" })
        .fromTo(q(".mnu__link > span"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.06 }, 0.3)
        .fromTo(q(".mnu__fade"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06 }, 0.5);
    },
    { scope: menu },
  );

  useEffect(() => {
    lockScroll(open);
    if (!tl.current) return;
    if (prefersReducedMotion()) {
      tl.current.progress(open ? 1 : 0);
      if (!open && menu.current) menu.current.style.visibility = "hidden";
      return;
    }
    if (open) tl.current.timeScale(1).play();
    else tl.current.timeScale(1.6).reverse();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToTarget(href, href === "#inicio" ? 0 : -20), open ? 380 : 0);
  };

  return (
    <>
      <header className="hd" data-hidden={hidden && !open ? "" : undefined} data-scrolled={scrolled ? "" : undefined}>
        {/* faixa de informações do site anterior (só no computador, some ao rolar) */}
        <div className="hd__top" aria-label="Informações do studio">
          <span>
            <PinIcon width={14} height={14} /> São Luís · Maranhão
          </span>
          <span className="hd__top-mid">
            Capturando momentos <i aria-hidden>✦</i> Contando histórias
          </span>
          <span className="hd__top-right">
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">
              <WhatsappIcon width={14} height={14} /> {CONTACT.whatsappLabel}
            </a>
            <a href={`mailto:${CONTACT.email}`}>
              <MailIcon width={14} height={14} /> {CONTACT.email}
            </a>
          </span>
        </div>
        <div className="hd__bar">
          <a href="#inicio" className="hd__logo" onClick={go("#inicio")} aria-label="Studio Leandro Photografia — início">
            <Logo />
          </a>

          <nav className="hd__nav" aria-label="Navegação principal">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={go(n.href)} aria-current={active === n.href ? "true" : undefined}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hd__actions">
            <ThemeToggle />
            <a className="btn btn--ink btn--sm hd__cta" href={whatsappUrl()} target="_blank" rel="noreferrer">
              Agendar ensaio
            </a>
            <button
              className="hd__burger"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
            >
              <span data-open={open ? "" : undefined} />
            </button>
          </div>
        </div>
      </header>

      <div className="mnu" id="menu" ref={menu} aria-hidden={!open} inert={!open}>
        <div className="mnu__inner container">
          <nav className="mnu__nav" aria-label="Menu">
            {NAV.map((n, i) => (
              <a key={n.href} href={n.href} className="mnu__link" onClick={go(n.href)}>
                <span>
                  <small>0{i + 1}</small>
                  {n.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="mnu__aside">
            <Photo slug="ensaio-praia-danca" alt="" sizes="(max-width: 900px) 90vw, 30vw" className="mnu__photo mnu__fade" />
            <div className="mnu__contact mnu__fade">
              <a className="btn btn--wa" href={whatsappUrl()} target="_blank" rel="noreferrer">
                <WhatsappIcon width={20} height={20} /> Chamar no WhatsApp
              </a>
              {CONTACT.instagram.map((ig) => (
                <a key={ig.handle} href={ig.url} target="_blank" rel="noreferrer" className="mnu__ig">
                  <InstagramIcon width={18} height={18} />
                  <span>{ig.handle}</span>
                  <ArrowUpRight width={16} height={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

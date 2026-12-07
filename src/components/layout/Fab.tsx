"use client";

import { useEffect, useState } from "react";

import { InstagramIcon, WhatsappIcon } from "@/components/ui/Icons";
import { CONTACT, whatsappUrl } from "@/data/site";

/** Instagram pessoal do Leandro (esportes, shows, corporativo) — não o do studio. */
const LEANDRO_IG = CONTACT.instagram[1];

/**
 * Botões flutuantes: Instagram do Leandro em cima, WhatsApp embaixo.
 * Aparecem depois da abertura (a hero já tem seus próprios botões) e usam
 * as cores do tema: ciano à noite, dourado de dia.
 */
export function Fab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const hero = document.getElementById("inicio");
      setShow(window.scrollY > (hero ? hero.offsetHeight - window.innerHeight : 600));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const hidden = show ? undefined : "";

  return (
    <div className="fabs">
      <a
        className="fab fab--ig"
        href={LEANDRO_IG.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Instagram do Leandro ${LEANDRO_IG.handle}`}
        data-hidden={hidden}
        tabIndex={show ? 0 : -1}
      >
        <InstagramIcon width={26} height={26} />
        <span className="fab__tip">{LEANDRO_IG.handle}</span>
      </a>
      <a
        className="fab fab--wa"
        href={whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar no WhatsApp"
        data-hidden={hidden}
        tabIndex={show ? 0 : -1}
      >
        <WhatsappIcon width={28} height={28} />
        <span className="fab__tip">WhatsApp</span>
      </a>
    </div>
  );
}

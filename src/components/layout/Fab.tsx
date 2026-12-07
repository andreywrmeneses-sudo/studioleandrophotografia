"use client";

import { useEffect, useState } from "react";

import { WhatsappIcon } from "@/components/ui/Icons";
import { whatsappUrl } from "@/data/site";

/** WhatsApp flutuante: aparece depois da abertura (a hero já tem o botão). */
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
  return (
    <a className="fab" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Conversar no WhatsApp" data-hidden={show ? undefined : ""}>
      <WhatsappIcon width={28} height={28} />
    </a>
  );
}

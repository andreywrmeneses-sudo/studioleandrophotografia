"use client";

import { useEffect, useState } from "react";

import { ArrowUpRight, ClockIcon, PinIcon, WhatsappIcon } from "@/components/ui/Icons";
import { CONTACT, whatsappUrl } from "@/data/site";

/** dias: 0 = domingo … 6 = sábado (fuso de São Luís) */
const HOURS = [
  { days: "Terça a sexta", time: "08:00 às 19:00", weekdays: [2, 3, 4, 5], open: 8, close: 19 },
  { days: "Domingo", time: "10:00 às 19:00", weekdays: [0], open: 10, close: 19 },
];

function isOpenNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Fortaleza",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const hour = (Number(get("hour")) % 24) + Number(get("minute")) / 60;
  return HOURS.some((h) => h.weekdays.includes(day) && hour >= h.open && hour < h.close);
}

const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`;
const EMBED = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.address)}&z=16&output=embed`;

/** Visite o studio — mapa, endereço, horários e o "aberto agora" do site anterior. */
export function Studio() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => setOpen(isOpenNow());
    tick();
    const t = window.setInterval(tick, 60_000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section className="st" id="studio" aria-labelledby="st-title">
      <div className="container st__grid">
        <div className="st__copy">
          <p className="eyebrow" data-reveal="fade">
            Localização
          </p>
          <h2 className="section-title" id="st-title" data-reveal="lines">
            Visite o <span className="sunlit">studio.</span>
          </h2>
          <p className="lead" data-reveal="fade">
            Um espaço pensado para ensaios, retratos e reuniões de projeto — com controle de luz e um ambiente reservado para você.
          </p>

          <div className="st__card glass" data-reveal="fade" data-delay="0.1">
            <p className="st__row">
              <PinIcon width={18} height={18} />
              <span>{CONTACT.address}</span>
            </p>
            <div className="st__row st__row--top">
              <ClockIcon width={18} height={18} />
              <div className="st__hours">
                {open !== null && (
                  <span className={`st__status${open ? " is-open" : ""}`}>
                    <i aria-hidden /> {open ? "Aberto agora" : "Fechado agora"}
                  </span>
                )}
                <dl>
                  {HOURS.map((h) => (
                    <div key={h.days}>
                      <dt>{h.days}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="st__actions">
              <a className="btn btn--ink btn--sm" href={MAPS} target="_blank" rel="noreferrer">
                Como chegar <ArrowUpRight width={16} height={16} />
              </a>
              <a className="btn btn--wa btn--sm" href={whatsappUrl("Olá, Leandro! Quero agendar uma visita ao studio.")} target="_blank" rel="noreferrer">
                <WhatsappIcon width={18} height={18} /> Agendar visita
              </a>
            </div>
          </div>
        </div>

        <div className="st__map" data-reveal="clip">
          <iframe title="Mapa: Studio Leandro Photografia em São Luís" src={EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}

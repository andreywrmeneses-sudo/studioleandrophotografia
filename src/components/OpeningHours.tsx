import { useEffect, useState } from "react";

/** dias: 0 = domingo … 6 = sábado */
const HOURS = [
  { days: "Terça a sexta", time: "08:00 às 19:00", weekdays: [2, 3, 4, 5], open: 8, close: 19 },
  { days: "Domingo", time: "10:00 às 19:00", weekdays: [0], open: 10, close: 19 },
];

/** Verifica no fuso de São Luís (UTC-3) se o studio está atendendo agora. */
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

export function OpeningHours() {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOpen(isOpenNow());
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">Horários de atendimento</p>
        {open !== null && (
          <span
            className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase"
            style={{ animation: "blur-in .6s ease both" }}
          >
            <span className="relative flex h-2 w-2">
              {open && (
                <span className="absolute inset-0 animate-ping rounded-full bg-signature opacity-70" />
              )}
              <span
                className={`relative h-2 w-2 rounded-full ${open ? "bg-signature" : "bg-stone/60"}`}
              />
            </span>
            <span className={open ? "text-signature" : "text-stone"}>
              {open ? "Aberto agora" : "Fechado agora"}
            </span>
          </span>
        )}
      </div>

      <ul className="mt-5 divide-y divide-ivory/10 border-y border-ivory/10">
        {HOURS.map((h) => (
          <li key={h.days} className="flex items-baseline justify-between gap-4 py-4">
            <span className="text-sm text-stone">{h.days}</span>
            <span className="text-display text-2xl text-ivory">{h.time}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-relaxed text-stone">
        Horários de atendimento no studio. Para outros dias e coberturas externas, fale conosco pelo
        WhatsApp.
      </p>
    </div>
  );
}

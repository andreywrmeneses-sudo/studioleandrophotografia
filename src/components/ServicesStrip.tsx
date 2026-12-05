import { Camera, Gem, Medal, Music2, Trophy } from "lucide-react";
import { Reveal } from "./Reveal";

const SERVICES = [
  {
    icon: Trophy,
    title: "Esportes",
    text: "Intensidade e emoção em cada segundo.",
    href: "#esportes",
  },
  {
    icon: Gem,
    title: "Eventos",
    text: "Casamentos, aniversários e celebrações.",
    href: "#eventos",
  },
  {
    icon: Medal,
    title: "Maratonas",
    text: "O suor do percurso e a medalha erguida.",
    href: "#portfolio",
  },
  {
    icon: Music2,
    title: "Shows e festas",
    text: "Luzes, música e emoção coletiva.",
    href: "#shows",
  },
  {
    icon: Camera,
    title: "Studio",
    text: "Ensaios e retratos com luz controlada.",
    href: "#studio",
  },
];

export function ServicesStrip() {
  return (
    // Faixa de largura total, no mesmo tom escuro da hero: a hero continua por trás dos cards
    <div className="theme-stage relative z-10 -mt-6 bg-ink pb-16 lg:-mt-14 lg:pb-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <Reveal variant="up">
          <ul className="theme-stage grid grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-ivory/10 bg-ivory/10 shadow-[0_40px_90px_-40px_var(--shadow-strong)] sm:grid-cols-3 lg:grid-cols-5">
            {SERVICES.map((s, i) => (
              <li
                key={s.title}
                className={`bg-ink-2 ${i === SERVICES.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
              >
                <a
                  href={s.href}
                  className="group relative flex h-full flex-col items-center px-3 py-8 text-center transition-colors duration-500 hover:bg-ivory/[0.03] sm:px-6 sm:py-10"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-ivory/12 text-signature transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:border-signature group-hover:bg-signature group-hover:text-on-signature">
                    <s.icon className="h-6 w-6" strokeWidth={1.4} />
                  </span>
                  <span className="mt-5 text-[10px] font-bold tracking-[0.16em] text-ivory uppercase sm:text-[11px] sm:tracking-[0.24em]">
                    {s.title}
                  </span>
                  <span className="mt-2 max-w-[16rem] text-[13px] leading-relaxed text-stone">
                    {s.text}
                  </span>
                  <span
                    className="absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 bg-signature transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}

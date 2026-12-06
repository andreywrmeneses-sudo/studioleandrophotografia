import { ArrowUpRight, Clock, Instagram, Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { CONTACT } from "@/data/photos";
import { WhatsAppIcon } from "./FloatingButtons";

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`;

/** Quebra o e-mail só no "@", nunca no meio de uma palavra */
function EmailText() {
  const [user, domain] = CONTACT.email.toLowerCase().split("@");
  return (
    <>
      {user}
      <wbr />@{domain}
    </>
  );
}

function Row({
  icon,
  label,
  href,
  external = true,
  children,
}: {
  icon: ReactNode;
  label: string;
  href: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-t border-ivory/8 px-6 py-5 transition-colors duration-500 hover:bg-ivory/[0.03] sm:px-8"
    >
      <span className="grid h-10 w-10 place-items-center rounded-full border border-ivory/12 text-signature transition-all duration-500 group-hover:border-signature group-hover:bg-signature group-hover:text-on-signature">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="eyebrow block !text-[10px]">{label}</span>
        <span className="mt-1.5 block text-[14px] leading-snug text-ivory transition-colors duration-300 group-hover:text-signature">
          {children}
        </span>
      </span>
      <ArrowUpRight className="h-4 w-4 text-stone/70 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signature" />
    </a>
  );
}

export function ContactChannels() {
  return (
    <aside className="flex h-full flex-col overflow-hidden border border-ivory/10 bg-ink-2">
      <div className="px-6 pt-8 pb-7 sm:px-8">
        <span className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-signature" aria-hidden />
          Atendimento direto
        </span>
        <p className="text-subtitle mt-4 text-[2rem] leading-tight text-ivory">
          Prefere <span className="font-script text-[1.2em] text-signature">conversar?</span>
        </p>
        <p className="mt-3 text-sm leading-relaxed text-stone">
          Escolha o canal mais confortável para você.
        </p>
      </div>

      <Row
        icon={<WhatsAppIcon className="h-4 w-4" />}
        label="WhatsApp"
        href={`https://wa.me/${CONTACT.whatsappDigits}`}
      >
        {CONTACT.whatsappLabel}
      </Row>
      <Row
        icon={<Mail className="h-4 w-4" />}
        label="E-mail"
        href={`mailto:${CONTACT.email}`}
        external={false}
      >
        <EmailText />
      </Row>
      <Row icon={<Instagram className="h-4 w-4" />} label="Instagram" href={CONTACT.instagram}>
        {CONTACT.instagramLabel}
      </Row>
      <Row icon={<MapPin className="h-4 w-4" />} label="Endereço" href={MAPS_URL}>
        Av. dos Franceses, Nº 4 — Santo Antônio
        <span className="mt-0.5 block text-[13px] text-stone">São Luís · MA · CEP 65036-284</span>
      </Row>

      <div className="mt-auto flex items-start gap-4 border-t border-ivory/8 bg-ink/40 px-6 py-5 sm:px-8">
        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-signature" />
        <dl className="grid flex-1 grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[13px]">
          <dt className="text-stone">Terça a sexta</dt>
          <dd className="text-right text-ivory">08:00 às 19:00</dd>
          <dt className="text-stone">Domingo</dt>
          <dd className="text-right text-ivory">10:00 às 19:00</dd>
        </dl>
      </div>
    </aside>
  );
}

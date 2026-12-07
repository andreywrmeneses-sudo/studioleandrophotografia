"use client";

import { useState, useSyncExternalStore } from "react";

import { ArrowRight, ClockIcon, InstagramIcon, MailIcon, PinIcon, WhatsappIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { CONTACT, whatsappUrl } from "@/data/site";

/** Hoje em São Luís (AAAA-MM-DD): menor data que o calendário aceita. */
const todayInSaoLuis = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Fortaleza", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const noSubscribe = () => () => {};

const KINDS = ["Casamento civil", "Ensaio gestante / casal / família", "Chá revelação ou aniversário", "Corrida ou evento esportivo", "Show, festa ou evento", "Outro"];

/**
 * Contato — o formulário não guarda nada: monta a mensagem e abre o
 * WhatsApp do studio já preenchido (o canal que o Leandro usa no Instagram).
 */
export function Contact() {
  const [name, setName] = useState("");
  const [kind, setKind] = useState(KINDS[0]);
  const [date, setDate] = useState("");
  const [msg, setMsg] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);
  // vazio no servidor: a data certa só existe no navegador (a página fica em cache por até 1 minuto)
  const today = useSyncExternalStore(noSubscribe, todayInSaoLuis, () => "");

  const text = () => {
    const d = date ? new Date(`${date}T12:00:00`).toLocaleDateString("pt-BR") : "";
    return [
      `Olá, Leandro! Meu nome é ${name.trim() || "—"}.`,
      email.trim() && `E-mail: ${email.trim()}`,
      `Quero saber sobre: ${kind}.`,
      d && `Data: ${d}.`,
      msg.trim() && msg.trim(),
    ]
      .filter(Boolean)
      .join("\n");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    if (date && today && date < today) return; // data passada (digitada à mão): não envia
    window.open(whatsappUrl(text()), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section className="ct" id="contato" aria-labelledby="ct-title">
      <div className="ct__bg" aria-hidden>
        <div data-parallax="0.14" className="ct__bg-par">
          <Photo slug="cha-revelacao-abraco" alt="" sizes="100vw" quality={70} />
        </div>
      </div>

      <div className="container ct__grid">
        <div className="ct__copy">
          <p className="eyebrow eyebrow--night" data-reveal="fade">
            Contato
          </p>
          <h2 className="section-title" id="ct-title" data-reveal="lines">
            Vamos transformar seu momento em <span className="ct__hot">imagem?</span>
          </h2>
          <p className="ct__lead" data-reveal="fade">
            Conte o que você tem em mente. Respondemos com as possibilidades de cobertura e o orçamento.
          </p>
          <ul className="ct__list" data-reveal="fade" data-delay="0.15">
            <li>
              <WhatsappIcon width={18} height={18} />
              <a href={whatsappUrl()} target="_blank" rel="noreferrer">
                {CONTACT.whatsappLabel}
              </a>
            </li>
            <li>
              <MailIcon width={18} height={18} />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            {CONTACT.instagram.map((ig) => (
              <li key={ig.handle}>
                <InstagramIcon width={18} height={18} />
                <a href={ig.url} target="_blank" rel="noreferrer">
                  {ig.handle}
                </a>
              </li>
            ))}
            <li>
              <PinIcon width={18} height={18} />
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`} target="_blank" rel="noreferrer">
                {CONTACT.address}
              </a>
            </li>
            <li>
              <ClockIcon width={18} height={18} />
              <span>{CONTACT.hours.map((h) => `${h.days}, ${h.time}`).join(" · ")}</span>
            </li>
          </ul>
        </div>

        <form className="ct__form glass--dark" onSubmit={submit} data-reveal="fade" data-delay="0.1">
          <p className="ct__form-title">Conte a sua ideia</p>
          <label>
            <span>Nome completo</span>
            <input value={name} onChange={(e) => setName(e.target.value)} name="nome" autoComplete="name" placeholder="Seu nome completo" maxLength={100} required />
          </label>
          <label>
            <span>E-mail</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} name="email" autoComplete="email" placeholder="seuemail@exemplo.com" required />
          </label>
          <label>
            <span>Tipo de ensaio ou evento</span>
            <select value={kind} onChange={(e) => setKind(e.target.value)} name="tipo">
              {KINDS.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Data (se já tiver)</span>
            <input type="date" value={date} min={today || undefined} onChange={(e) => setDate(e.target.value)} name="data" />
          </label>
          <label>
            <span>Sua proposta</span>
            <textarea value={msg} onChange={(e) => setMsg(e.target.value)} name="mensagem" rows={3} maxLength={1500} required placeholder="Tipo de cobertura, data, local e o que você imagina." />
          </label>
          <details className="ct__lgpd">
            <summary>Termos de aceitação — LGPD</summary>
            <p>
              Ao enviar sua proposta, seus dados (nome, e-mail e a descrição enviada) serão utilizados exclusivamente para que o Studio Leandro
              Photografia entre em contato e elabore o orçamento solicitado. Não compartilhamos suas informações com terceiros e você pode
              solicitar a correção ou exclusão dos seus dados a qualquer momento, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
            </p>
          </details>
          <label className="ct__consent">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
            <span>Li e aceito os termos de uso dos meus dados (LGPD).</span>
          </label>
          <button className="btn btn--wa" type="submit">
            <WhatsappIcon width={20} height={20} /> Enviar pelo WhatsApp <ArrowRight width={18} height={18} />
          </button>
          <small className="ct__note" role="status" aria-live="polite">
            {sent ? "Abrimos o WhatsApp com a sua mensagem pronta. Se não abriu, toque no botão de novo." : "Abre o WhatsApp com a mensagem pronta. Nada é salvo no site."}
          </small>
        </form>
      </div>
    </section>
  );
}

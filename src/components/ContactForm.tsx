import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { CONTACT } from "@/data/photos";

type Errors = { nome?: string; email?: string; proposta?: string; consent?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative min-w-0">
      {children}
      <label
        htmlFor={id}
        className="eyebrow pointer-events-none absolute top-7 left-0 origin-left transition-all duration-500 ease-[var(--ease-out-expo)] peer-focus:top-0 peer-focus:scale-90 peer-focus:!text-signature peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:scale-90"
      >
        {label}
      </label>
      <span
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-signature transition-transform duration-700 ease-[var(--ease-out-expo)] peer-focus:scale-x-100"
        aria-hidden
      />
      {error && (
        <p id={`erro-${id}`} className="absolute -bottom-6 left-0 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [proposta, setProposta] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    const n = nome.trim();
    const m = email.trim();
    const p = proposta.trim();
    if (!n) e.nome = "Informe seu nome completo.";
    else if (n.length > 100) e.nome = "O nome deve ter no máximo 100 caracteres.";
    if (!m) e.email = "Informe seu e-mail.";
    else if (!EMAIL_RE.test(m) || m.length > 255) e.email = "Informe um e-mail válido.";
    if (!p) e.proposta = "Descreva sua proposta de foto.";
    else if (p.length > 1500) e.proposta = "A proposta deve ter no máximo 1500 caracteres.";
    if (!consent) e.consent = "É necessário aceitar os termos de uso de dados (LGPD) para enviar.";
    return e;
  };

  const message = () =>
    `Nome Completo:\n${nome.trim()}\n\nE-mail:\n${email.trim()}\n\nProposta:\n${proposta.trim()}`;

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    window.open(
      `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(message())}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };

  const input =
    "peer block w-full rounded-none border-0 border-b border-ivory/20 bg-transparent px-0 pt-6 pb-3 text-base text-ivory outline-none placeholder:text-transparent transition-colors duration-300 focus:placeholder:text-stone/50";

  if (sent) {
    return (
      <div
        className="border border-ivory/10 bg-ink-2 p-10 text-center sm:p-14"
        role="status"
        aria-live="polite"
        style={{ animation: "blur-in .7s cubic-bezier(.16,1,.3,1) both" }}
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-signature text-on-signature">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="text-subtitle mt-7 text-4xl text-ivory">
          Proposta <span className="font-script text-signature">preparada.</span>
        </h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone">
          Abrimos o WhatsApp com sua mensagem pronta. Se a janela não apareceu, toque no botão
          abaixo para enviar.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(message())}`}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-primary"
          >
            Abrir WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setNome("");
              setEmail("");
              setProposta("");
              setConsent(false);
            }}
            className="btn btn-outline"
          >
            Enviar outra proposta
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border border-ivory/10 bg-ink-2 p-7 sm:p-12">
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        <Field id="nome" label="Nome completo" error={errors.nome}>
          <input
            id="nome"
            name="nome"
            value={nome}
            maxLength={100}
            autoComplete="name"
            onChange={(e) => setNome(e.target.value)}
            aria-invalid={!!errors.nome}
            aria-describedby={errors.nome ? "erro-nome" : undefined}
            className={input}
            placeholder="Seu nome"
          />
        </Field>

        <Field id="email" label="E-mail" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            maxLength={255}
            autoComplete="email"
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "erro-email" : undefined}
            className={input}
            placeholder="voce@email.com"
          />
        </Field>

        <div className="sm:col-span-2">
          <Field id="proposta" label="Proposta de foto" error={errors.proposta}>
            <textarea
              id="proposta"
              name="proposta"
              rows={4}
              value={proposta}
              maxLength={1500}
              onChange={(e) => setProposta(e.target.value)}
              aria-invalid={!!errors.proposta}
              aria-describedby={errors.proposta ? "erro-proposta" : undefined}
              className={`${input} resize-y`}
              placeholder="Conte sobre o momento: tipo de cobertura, data, local e o que você imagina."
            />
          </Field>
        </div>
      </div>

      <div className="mt-12 border-l-2 border-signature/60 bg-ivory/[0.03] p-5 sm:p-6">
        <span className="eyebrow block !text-signature">Termos de aceitação — LGPD</span>
        <p className="mt-3 text-xs leading-relaxed text-stone">
          Ao enviar sua proposta, seus dados (nome, e-mail e a descrição enviada) serão utilizados
          exclusivamente para que o Studio Leandro Photografia entre em contato e elabore o
          orçamento solicitado. Não compartilhamos suas informações com terceiros e você pode
          solicitar a correção ou exclusão dos seus dados a qualquer momento, conforme a Lei Geral
          de Proteção de Dados (Lei nº 13.709/2018).
        </p>
        <label htmlFor="consent" className="mt-5 flex cursor-pointer items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "erro-consent" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-signature)]"
          />
          <span className="text-xs leading-relaxed text-ivory">
            Li e aceito os termos de uso e tratamento dos meus dados pessoais.
          </span>
        </label>
        {errors.consent && (
          <p id="erro-consent" className="mt-2 text-xs text-destructive">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-stone">
          Sua proposta é enviada diretamente pelo WhatsApp do studio.
        </p>
        <button type="submit" disabled={!consent} className="btn btn-primary w-full sm:w-auto">
          Enviar proposta
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

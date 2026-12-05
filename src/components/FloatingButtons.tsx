import { useEffect, useState } from "react";
import { Instagram } from "lucide-react";
import { CONTACT } from "@/data/photos";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.464 3.488" />
    </svg>
  );
}

export function FloatingButtons() {
  const [visible, setVisible] = useState(false);

  // Aparecem depois do hero, para não competir com a abertura
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const base =
    "group relative grid h-14 w-14 place-items-center rounded-full border border-ivory/15 bg-ink/80 text-signature shadow-[0_20px_40px_-18px_var(--shadow-strong)] backdrop-blur-md transition-all duration-500 ease-[var(--ease-out-expo)] hover:scale-105 hover:border-signature hover:bg-signature hover:text-on-signature focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signature";
  const tip =
    "pointer-events-none absolute right-full mr-3 hidden translate-x-2 bg-ivory px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] whitespace-nowrap text-ink uppercase opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 sm:block";

  return (
    <div
      className={`fixed right-4 bottom-4 z-80 flex flex-col items-center gap-3 transition-all duration-700 ease-[var(--ease-out-expo)] sm:right-6 sm:bottom-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <a
        href={CONTACT.instagram}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Abrir o perfil do Studio Leandro Photografia no Instagram"
        tabIndex={visible ? 0 : -1}
        className={base}
      >
        <Instagram className="h-6 w-6" strokeWidth={1.6} />
        <span className={tip}>Instagram</span>
      </a>

      <a
        href={`https://wa.me/${CONTACT.whatsappDigits}`}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Conversar no WhatsApp"
        tabIndex={visible ? 0 : -1}
        className={`${base} !border-signature !bg-signature !text-on-signature`}
        style={{ animation: "pulse-ring 3.2s ease-out infinite" }}
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className={tip}>WhatsApp</span>
      </a>
    </div>
  );
}

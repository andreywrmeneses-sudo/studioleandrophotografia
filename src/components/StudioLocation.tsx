import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { CONTACT, studioPhoto } from "@/data/photos";
import { OpeningHours } from "./OpeningHours";
import { Parallax } from "./Parallax";
import { Reveal, RevealImage } from "./Reveal";

export function StudioLocation() {
  return (
    <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-0">
      <div className="relative lg:col-span-8 lg:col-start-1 lg:row-start-1">
        <RevealImage
          src={studioPhoto}
          alt="Interior do Studio Leandro Photografia com iluminação profissional"
          width={1600}
          height={1067}
          className="aspect-[4/3] rounded-[3px] sm:aspect-[16/10] lg:aspect-auto lg:h-[640px]"
        />
        <span className="eyebrow absolute top-5 left-5 bg-ink/70 px-3 py-2 !text-ivory backdrop-blur-md">
          O studio
        </span>
      </div>

      <Parallax
        strength={30}
        className="relative z-10 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:self-center"
      >
        <Reveal variant="right">
          <div className="border border-ivory/10 bg-ink-2 p-7 shadow-[0_50px_100px_-40px_var(--shadow-strong)] sm:p-10">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-signature/40 text-signature">
                <MapPin className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div className="min-w-0">
                <p className="eyebrow">Endereço</p>
                <p className="text-display mt-2 text-[1.6rem] leading-snug text-ivory">
                  {CONTACT.address}
                </p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-stone">
              Um espaço pensado para ensaios, retratos e reuniões de projeto — com controle total de
              luz e um ambiente reservado para você.
            </p>

            <div className="mt-8">
              <OpeningHours />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-primary btn-sm"
              >
                Como chegar
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${CONTACT.whatsappDigits}`}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-outline btn-sm"
              >
                <MessageCircle className="h-4 w-4" />
                Agendar visita
              </a>
            </div>
          </div>
        </Reveal>
      </Parallax>
    </div>
  );
}

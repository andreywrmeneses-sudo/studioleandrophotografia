import { ArrowUpRight, InstagramIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { SiteImage } from "@/components/ui/SiteImage";
import { CONTACT, MARQUEE_WORDS } from "@/data/site";
import type { SitePhoto } from "@/lib/site-photos";

/** Faixa de palavras correndo (como no site anterior). */
export function WordsBand() {
  const row = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <section className="wb" aria-label="Especialidades em destaque">
      <div className="wb__track">
        {[0, 1].map((k) => (
          <div className="wb__group" key={k} aria-hidden={k === 1}>
            {row.map((w, i) => (
              <span key={`${w}-${i}`} className={`wb__word${i % 2 ? " wb__word--stroke" : ""}`}>
                {w}
                <i aria-hidden>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Atos heroicos — o texto e a foto da bombeira do site anterior. */
export function Heroic() {
  return (
    <section className="hz" aria-labelledby="hz-title">
      <span className="hz__ghost display" aria-hidden>
        Coragem
      </span>
      <div className="container hz__grid">
        <div className="hz__media" data-reveal="clip">
          <div className="hz__par" data-parallax="0.14">
            <Photo slug="bombeiro" alt="Bombeira militar sendo resfriada com água após uma prova de resistência" sizes="(max-width: 900px) 90vw, 40vw" />
          </div>
          <span className="hz__tag glass--dark">Atos heroicos</span>
        </div>
        <div className="hz__copy">
          <p className="eyebrow eyebrow--night" data-reveal="fade">
            Coragem em cada quadro
          </p>
          <h2 className="section-title" id="hz-title" data-reveal="lines">
            Uma ação de humanidade, registrada <span className="hz__hot">eternamente no tempo.</span>
          </h2>
          <p className="hz__text" data-reveal="fade" data-delay="0.15">
            Existem gestos que duram segundos e significam uma vida inteira. A fotografia é o que impede que eles se percam: o esforço até o
            limite, o socorro que chega, a mão estendida a quem precisa. Registrar atos heroicos é transformar coragem em memória — imagens que
            honram quem age quando ninguém está olhando.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Faixa do Instagram — 12 fotos misturadas das seções, levando ao perfil. */
export function InstagramStrip({ photos }: { photos: SitePhoto[] }) {
  if (photos.length === 0) return null;
  const row = [...photos, ...photos];
  return (
    <section className="ig" aria-labelledby="ig-title">
      <div className="container ig__head">
        <div>
          <p className="eyebrow" data-reveal="fade">
            Instagram
          </p>
          <h2 className="ig__title display" id="ig-title" data-reveal="lines">
            Acompanhe os bastidores.
          </h2>
        </div>
        <div className="ig__links" data-reveal="fade">
          {CONTACT.instagram.map((ig) => (
            <a key={ig.handle} href={ig.url} target="_blank" rel="noreferrer" className="ig__link glass">
              <InstagramIcon width={18} height={18} />
              {ig.handle}
              <ArrowUpRight width={16} height={16} />
            </a>
          ))}
        </div>
      </div>
      <div className="ig__track">
        {[0, 1].map((k) => (
          <div className="ig__group" key={k} aria-hidden={k === 1}>
            {row.slice(0, photos.length).map((p, i) => (
              <a
                key={`${p.id}-${i}`}
                href={CONTACT.instagram[1].url}
                target="_blank"
                rel="noreferrer"
                className="ig__cell"
                tabIndex={k === 1 ? -1 : 0}
                aria-label={`${p.title || p.alt} — ver no Instagram`}
              >
                <SiteImage photo={p} alt="" sizes="(max-width: 700px) 46vw, 18vw" quality={70} />
                <span className="ig__over">
                  <InstagramIcon width={22} height={22} />
                </span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

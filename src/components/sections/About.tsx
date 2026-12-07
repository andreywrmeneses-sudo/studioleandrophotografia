import { ArrowUpRight, InstagramIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { CONTACT } from "@/data/site";

/** Sobre — quem está atrás da câmera, com os dois perfis do Instagram. */
export function About() {
  return (
    <section className="ab" id="sobre" aria-labelledby="ab-title">
      <div className="container ab__grid">
        <div className="ab__media">
          <div className="ab__frame" data-reveal="clip">
            <div data-parallax="0.12" className="ab__par">
              <Photo slug="leandro" alt="Leandro, fotógrafo do Studio Leandro Photografia" sizes="(max-width: 900px) 90vw, 40vw" />
            </div>
          </div>
          <p className="ab__badge glass" data-reveal="fade" data-delay="0.3">
            <b>Leandro</b>
            <span>Fotógrafo · São Luís – MA</span>
          </p>
        </div>

        <div className="ab__copy">
          <p className="eyebrow" data-reveal="fade">
            A mente por trás do studio
          </p>
          <h2 className="section-title" id="ab-title" data-reveal="lines">
            Mais do que fotografar. <span className="sunlit">Contar histórias.</span>
          </h2>
          <div className="ab__text" data-reveal="fade" data-delay="0.1">
            <p>
              O trabalho do Studio Leandro Photografia nasce da atenção ao que acontece entre um quadro e outro: a emoção, o movimento, a
              personalidade de quem está diante da lente, os detalhes que passam despercebidos e os momentos espontâneos que ninguém planeja.
            </p>
          </div>

          <blockquote className="ab__quote" data-reveal="fade" data-delay="0.15">
            <p>
              “Sou um fotógrafo com muito amor e dedicação ao meu trabalho. Sempre estou registrando tudo e guardando as maiores e inesquecíveis
              lembranças!”
            </p>
            <footer>— Leandro</footer>
          </blockquote>

          <ul className="ab__ig" data-reveal="fade" data-delay="0.2">
            {CONTACT.instagram.map((ig) => (
              <li key={ig.handle}>
                <a href={ig.url} target="_blank" rel="noreferrer" className="glass">
                  <span className="ab__ig-icon">
                    <InstagramIcon width={18} height={18} />
                  </span>
                  <span>
                    <b>{ig.handle}</b>
                    <small>{ig.label}</small>
                  </span>
                  <ArrowUpRight width={18} height={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

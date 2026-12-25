import { BRAND } from '../data/content';
import { ArrowDownIcon, PlayIcon } from './Icons';
import { MediaPlaceholder } from './MediaPlaceholder';

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <MediaPlaceholder
          kind="video"
          src={BRAND.heroVideoPoster}
          videoSrc={BRAND.heroVideoSrc || undefined}
          alt="Video de desfile de la María Auxiliadora Banda Show en Mérida, Venezuela"
          eager
        />
      </div>

      <div className="hero__grid">
        <div>
          <p className="hero__eyebrow">M.A.B.S. · Mérida, Venezuela</p>
          <h1 id="hero-title" className="hero__title">
            ¿Sin experiencia? <em>Perfecto.</em> Aquí solo necesitas ganas de sonar y brillar.
          </h1>
          <p className="hero__lead">
            María Auxiliadora Banda Show abre sus puertas a quien nunca ha tocado un
            instrumento, nunca ha marchado o simplemente quiere pertenecer a algo grande.
            Empieza en la Escuela de Formación y crece con la banda.
          </p>
          <div className="hero__actions">
            <a className="btn btn-gold" href="#roles">
              Descubre tu lugar en la banda
            </a>
            <a className="btn btn-outline-light" href="#comunidad">
              <PlayIcon width={16} height={16} />
              Mira el efecto manada
            </a>
          </div>
          <div className="hero__meta">
            <span>
              <strong>Escuela:</strong> Miércoles 2:00 – 4:00 PM
            </span>
            <span>
              <strong>Banda Show:</strong> Jueves a Sábado 2:00 – 5:00 PM
            </span>
          </div>
        </div>

        <div className="hero__crest-frame">
          <img src={BRAND.crest} alt="Escudo de María Auxiliadora Banda Show, Mérida, Venezuela" />
        </div>
      </div>

      <a className="hero__scroll" href="#roles" aria-label="Desplazarse a Elige tu Rol">
        Desliza para elegir tu rol
        <ArrowDownIcon width={16} height={16} />
      </a>
    </section>
  );
}

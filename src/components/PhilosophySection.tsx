import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { PHILOSOPHY, PHILOSOPHY_MEDIA } from '../data/content';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';
import { MediaPlaceholder } from './MediaPlaceholder';
import { SectionHead } from './SectionHead';

export function PhilosophySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slide, setSlide] = useState(0);
  const [tapped, setTapped] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const pillar = PHILOSOPHY[activeIndex];
  const items = PHILOSOPHY_MEDIA[pillar.id];
  const media = items[slide];

  useEffect(() => {
    setSlide(0);
    setTapped(false);
  }, [activeIndex]);

  const goPillar = (dir: -1 | 1) =>
    setActiveIndex((current) => (current + dir + PHILOSOPHY.length) % PHILOSOPHY.length);
  const goMedia = (dir: -1 | 1) => setSlide((s) => (s + dir + items.length) % items.length);

  const onCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    goPillar(event.key === 'ArrowRight' ? 1 : -1);
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(max-width: 900px)').matches ||
      event.touches.length !== 1
    ) return;
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;
    goPillar(dx < 0 ? 1 : -1);
  };

  return (
    <section id="filosofia" className="section section-light" aria-labelledby="filosofia-title">
      <div className="container">
        <SectionHead
          index="03"
          kicker="Sistema Preventivo Salesiano"
          title="La Filosofía"
          id="filosofia-title"
          intro="No se trata solo de sonar bien. Tres palabras guían cómo se ensaya, cómo se trata a quien llega nuevo y por qué se vuelve una segunda casa."
        />

        <div className="philosophy-grid">
          <div
            className="philosophy-carousel"
            role="group"
            aria-roledescription="carrusel"
            aria-label="Pilares de la Filosofía Salesiana"
            tabIndex={0}
            onKeyDown={onCarouselKeyDown}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onTouchCancel={() => { touchStart.current = null; }}
          >
            <button
              className="icon-btn philosophy-carousel__arrow"
              type="button"
              aria-label="Pilar anterior"
              onClick={() => goPillar(-1)}
            >
              <ArrowLeftIcon />
            </button>

            <div className="philosophy-carousel__track">
              {PHILOSOPHY.map((item, index) => {
                const active = index === activeIndex;
                const itemMedia = PHILOSOPHY_MEDIA[item.id][0];
                return (
                  <article
                    key={item.id}
                    id={active ? 'philosophy-slide' : undefined}
                    className="philosophy-card"
                    data-pillar={item.id}
                    data-active={active}
                    data-tapped={active && tapped}
                    aria-hidden={!active}
                    aria-label={`Pilar ${index + 1} de ${PHILOSOPHY.length}: ${item.name}`}
                    onClick={() => active && setTapped((t) => !t)}
                  >
                    <span className="philosophy-card__index">
                      0{index + 1} / {item.name}
                    </span>
                    <h3 className="philosophy-card__title">{item.name}</h3>
                    <p className="philosophy-card__quote">“{item.quote}”</p>
                    <p className="philosophy-card__example">{item.example}</p>
                    <MediaPlaceholder
                      className="philosophy-card__media"
                      kind="photo"
                      src={itemMedia.src}
                      alt={itemMedia.alt}
                    />
                    <span className="philosophy-card__hint">
                      {index + 1} / {PHILOSOPHY.length} ·{' '}
                      <span className="philosophy-card__hint-desktop">Usa las flechas o ← →</span>
                      <span className="philosophy-card__hint-mobile">desliza a izquierda o derecha</span>
                    </span>
                  </article>
                );
              })}
            </div>

            <button
              className="icon-btn philosophy-carousel__arrow"
              type="button"
              aria-label="Pilar siguiente"
              onClick={() => goPillar(1)}
            >
              <ArrowRightIcon />
            </button>
          </div>

          <div
            className="pillar-carousel"
            aria-label={`Carrusel multimedia del pilar ${pillar.name}`}
          >
            <div className="pillar-carousel__head">
              <div>
                <span className="section-kicker">Recuerdos del pilar</span>
                <p className="pillar-carousel__title">
                  <span className="pillar-carousel__name" data-pillar={pillar.id}>
                    {pillar.name}
                  </span>{' '}
                  en acción
                </p>
              </div>
              <div className="leader-arrows">
                <button
                  className="icon-btn"
                  type="button"
                  aria-label="Contenido anterior del pilar"
                  onClick={() => goMedia(-1)}
                >
                  <ArrowLeftIcon />
                </button>
                <button
                  className="icon-btn"
                  type="button"
                  aria-label="Contenido siguiente del pilar"
                  onClick={() => goMedia(1)}
                >
                  <ArrowRightIcon />
                </button>
              </div>
            </div>

            <div className="pillar-carousel__frame">
              <MediaPlaceholder
                key={`${pillar.id}-${media.id}`}
                className="pillar-carousel__media"
                kind="photo"
                src={media.src}
                alt={media.alt}
                label={media.label}
                eager
              />
              <div className="pillar-carousel__caption">
                <span className="pillar-carousel__count">{slide + 1} / {items.length}</span>
                <span>{media.alt}</span>
              </div>
            </div>

            <div className="pillar-carousel__dots" role="group" aria-label="Diapositivas del pilar">
              {items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className="pillar-carousel__dot"
                  aria-label={`Ver ${item.label}`}
                  aria-pressed={index === slide}
                  data-active={index === slide}
                  onClick={() => setSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

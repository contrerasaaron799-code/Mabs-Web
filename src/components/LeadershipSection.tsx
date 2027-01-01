import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { ALTO_MANDO_MEMBERS, LEADERS } from '../data/content';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';
import { MediaPlaceholder } from './MediaPlaceholder';
import { SectionHead } from './SectionHead';

export function LeadershipSection() {
  const [active, setActive] = useState(0);
  const [altoMando, setAltoMando] = useState(0);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const hasInteracted = useRef(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const goTo = (index: number) => {
    const next = (index + LEADERS.length) % LEADERS.length;
    hasInteracted.current = true;
    setActive(next);
  };

  useEffect(() => {
    if (!hasInteracted.current) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    cardRefs.current[active]?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [active]);

  const onChipKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  };

  const goAltoMando = (dir: -1 | 1) =>
    setAltoMando((i) => (i + dir + ALTO_MANDO_MEMBERS.length) % ALTO_MANDO_MEMBERS.length);
  const member = ALTO_MANDO_MEMBERS[altoMando];

  const onRailTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(max-width: 768px)').matches ||
      event.touches.length !== 1
    ) return;
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onRailTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy)) return;
    const dir: -1 | 1 = dx < 0 ? 1 : -1;
    if (LEADERS[active].id === 'am') {
      const atEdge = dir === 1
        ? altoMando === ALTO_MANDO_MEMBERS.length - 1
        : altoMando === 0;
      if (!atEdge) {
        goAltoMando(dir);
        return;
      }
      setAltoMando(dir === 1 ? 0 : ALTO_MANDO_MEMBERS.length - 1);
    } else {
      setAltoMando(0);
    }
    goTo(active + dir);
  };

  return (
    <section id="liderazgo" className="section section-light" aria-labelledby="liderazgo-title">
      <div className="container">
        <SectionHead
          index="04"
          kicker="Quienes caminan contigo"
          title="Conoce a quienes te van a guiar"
          id="liderazgo-title"
          intro="Un equipo que empezó sin experiencia y hoy sostiene la formación, la música y la puesta en escena de la banda."
        />

        <div className="leader-toolbar">
          <div className="leader-chips" role="group" aria-label="Seleccionar cargo">
            {LEADERS.map((leader, index) => (
              <button
                key={leader.id}
                className="leader-chip"
                type="button"
                aria-pressed={active === index}
                onClick={() => goTo(index)}
                onKeyDown={onChipKeyDown}
              >
                {leader.role}
              </button>
            ))}
          </div>
          <div className="leader-arrows">
            <button className="icon-btn" type="button" aria-label="Líder anterior" onClick={() => goTo(active - 1)}>
              <ArrowLeftIcon />
            </button>
            <button className="icon-btn" type="button" aria-label="Líder siguiente" onClick={() => goTo(active + 1)}>
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div
          className="leader-rail"
          aria-label="Carrusel de liderazgo"
          onTouchStart={onRailTouchStart}
          onTouchEnd={onRailTouchEnd}
          onTouchCancel={() => { touchStart.current = null; }}
        >
          {LEADERS.map((leader, index) => {
            const isAltoMando = leader.id === 'am';
            return (
              <article
                key={leader.id}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                className="leader-card"
                data-active={active === index}
                aria-current={active === index ? 'true' : undefined}
              >
                {isAltoMando ? (
                  <div className="alto-mando__frame" role="group" aria-roledescription="carrusel" aria-label="Integrantes del Alto Mando">
                    <MediaPlaceholder
                      className="leader-card__portrait"
                      kind="portrait"
                      src={member.image}
                      alt={member.alt}
                    />
                    <button
                      className="alto-mando__arrow alto-mando__arrow--prev"
                      type="button"
                      aria-label="Integrante anterior del Alto Mando"
                      onClick={(e) => {
                        e.stopPropagation();
                        goAltoMando(-1);
                      }}
                    >
                      <ArrowLeftIcon width={14} height={14} />
                    </button>
                    <button
                      className="alto-mando__arrow alto-mando__arrow--next"
                      type="button"
                      aria-label="Integrante siguiente del Alto Mando"
                      onClick={(e) => {
                        e.stopPropagation();
                        goAltoMando(1);
                      }}
                    >
                      <ArrowRightIcon width={14} height={14} />
                    </button>
                  </div>
                ) : (
                  <MediaPlaceholder
                    className="leader-card__portrait"
                    kind="portrait"
                    src={leader.image}
                    alt={leader.alt}
                  />
                )}
                <h3 className="leader-card__role">{isAltoMando ? member.role : leader.role}</h3>
                {isAltoMando ? (
                  <p className="alto-mando__meta">
                    <span className="alto-mando__name">{member.name}</span>
                    <span className="alto-mando__count">{altoMando + 1} / {ALTO_MANDO_MEMBERS.length}</span>
                  </p>
                ) : (
                  leader.name && <p className="leader-card__name">{leader.name}</p>
                )}
                <p className="leader-card__phrase">{isAltoMando ? (member.phrase ?? leader.phrase) : leader.phrase}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

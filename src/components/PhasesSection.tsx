import { useRef, type KeyboardEvent } from 'react';
import { useBand } from '../context/BandContext';
import { PHASES, type PhaseId } from '../data/content';
import { CalendarIcon } from './Icons';
import { MediaPlaceholder } from './MediaPlaceholder';
import { SectionHead } from './SectionHead';

const PHASE_ORDER: PhaseId[] = ['school', 'official'];

export function PhasesSection() {
  const { activePhase, setActivePhase } = useBand();
  const tabRefs = useRef<Record<PhaseId, HTMLButtonElement | null>>({
    school: null,
    official: null,
  });

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: PhaseId) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    const currentIndex = PHASE_ORDER.indexOf(current);
    const next = PHASE_ORDER[(currentIndex + offset + PHASE_ORDER.length) % PHASE_ORDER.length];
    setActivePhase(next);
    tabRefs.current[next]?.focus();
  };

  const phase = PHASES[activePhase];

  return (
    <section id="ruta" className="section section-light" aria-labelledby="ruta-title">
      <div className="container">
        <SectionHead
          index="02"
          kicker="Dos etapas, un mismo grupo"
          title="Tu Ruta en la Banda"
          id="ruta-title"
          intro="Todos empiezan en la Escuela de Formación. Cuando el ritmo ya te pertenece, das el salto a la Banda Show Oficial."
        />

        <div className="phase-switch" role="tablist" aria-label="Fases de la banda">
          <div className="phase-switch__inner">
            {PHASE_ORDER.map((id) => (
              <button
                key={id}
                ref={(node) => {
                  tabRefs.current[id] = node;
                }}
                id={`tab-${id}`}
                className="phase-tab"
                type="button"
                role="tab"
                data-phase={id}
                aria-selected={activePhase === id}
                aria-controls={`panel-${id}`}
                tabIndex={activePhase === id ? 0 : -1}
                onClick={() => setActivePhase(id)}
                onKeyDown={(event) => onTabKeyDown(event, id)}
              >
                {PHASES[id].name}
              </button>
            ))}
          </div>
        </div>

        <div
          id={`panel-${phase.id}`}
          className="phase-panel"
          data-phase={phase.id}
          role="tabpanel"
          aria-labelledby={`tab-${phase.id}`}
          tabIndex={0}
        >
          <div>
            <div className="phase-panel__top">
              <span className="phase-schedule">
                <CalendarIcon width={16} height={16} />
                {phase.schedule}
              </span>
              {phase.id === 'official' && (
                <span className="phase-insignia">Insignia de gala</span>
              )}
            </div>
            <h3 className="phase-title">{phase.title}</h3>
            <p className="phase-copy">{phase.copy}</p>
            <ul className="phase-list">
              {phase.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>

          <MediaPlaceholder
            className="phase-figure"
            kind={phase.id === 'school' ? 'photo' : 'gala'}
            src={phase.image}
            alt={phase.alt}
            label={phase.id === 'school' ? 'Escuela · ensayo' : 'Banda Show · gala'}
          />
        </div>
      </div>
    </section>
  );
}

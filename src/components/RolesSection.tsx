import { useEffect, useRef, useState } from 'react';
import { useBand } from '../context/BandContext';
import { MUSIC_SUBCATEGORIES, MUSICIAN_VIDEOS, ROLES, type Role } from '../data/content';
import { ChevronDownIcon } from './Icons';
import { MediaPlaceholder } from './MediaPlaceholder';
import { SectionHead } from './SectionHead';

function InstrumentVideoCard({
  id,
  label,
  detail,
  src,
  poster,
}: {
  id: string;
  label: string;
  detail: string;
  src: string;
  poster: string;
}) {
  const { selectedInstrument, selectInstrument } = useBand();
  const [muted, setMuted] = useState(true);
  const [broken, setBroken] = useState(false);
  const [reduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const isSelected = selectedInstrument === id;

  return (
    <article
      className="instrument-card"
      data-selected={isSelected}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`Elegir ${label} como mi instrumento`}
      onClick={() => selectInstrument(id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectInstrument(id);
        }
      }}
    >
      <div className="instrument-card__media media">
        {!broken ? (
          <video
            src={src}
            poster={poster}
            muted={muted}
            loop
            playsInline
            autoPlay={!reduceMotion}
            preload="metadata"
            controls={false}
            aria-label={`Video de ${label}`}
            onError={() => setBroken(true)}
          />
        ) : (
          <img src={poster} alt={`Placeholder de ${label}`} loading="lazy" decoding="async" />
        )}
        <button
          type="button"
          className="instrument-card__sound"
          aria-pressed={!muted}
          aria-label={broken ? `Video de ${label} pendiente` : muted ? `Activar sonido de ${label}` : `Silenciar ${label}`}
          disabled={broken}
          title={broken ? 'Coloca el archivo .mp4 para habilitar este video' : muted ? 'Activar sonido' : 'Silenciar'}
          onClick={(e) => {
            e.stopPropagation();
            if (broken) return;
            setMuted((m) => !m);
          }}
          onKeyDown={(e) => e.stopPropagation()}
        >
          {broken ? 'Video pendiente' : muted ? 'Activar sonido' : 'Silenciar'}
        </button>
        <span className="media-tag">Video · {label}</span>
      </div>
      <div className="instrument-card__body">
        <h5 className="instrument-card__name">{label}</h5>
        <p className="instrument-card__detail">{detail}</p>
      </div>
    </article>
  );
}

function RoleCard({ role }: { role: Role }) {
  const { selectedRole, expandedRole, selectRole } = useBand();
  const [openSubs, setOpenSubs] = useState<Record<string, boolean>>({
    madera: true,
    metal: false,
    percusion: false,
  });
  const panelRef = useRef<HTMLDivElement>(null);
  const isSelected = selectedRole === role.id;
  const isExpanded = expandedRole === role.id;
  const isMusicos = role.id === 'musicos';
  const panelId = `role-panel-${role.id}`;
  const triggerId = `role-trigger-${role.id}`;

  useEffect(() => {
    if (!isExpanded || !isMusicos) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(t);
  }, [isExpanded, isMusicos]);

  const toggleSub = (id: string) => {
    setOpenSubs((prev) => ({
      madera: false,
      metal: false,
      percusion: false,
      [id]: !prev[id],
    }));
  };

  return (
    <article
      className="role-card"
      data-span={role.span}
      data-group={role.group}
      data-selected={isSelected}
      data-expanded={isExpanded}
    >
      <button
        id={triggerId}
        className="role-card__trigger"
        type="button"
        aria-label={`${role.name}: ${role.short}`}
        aria-expanded={isExpanded}
        aria-pressed={isSelected}
        aria-controls={isMusicos ? panelId : undefined}
        onClick={() => selectRole(role.id)}
      >
        <div className="role-card__visual">
          <MediaPlaceholder
            kind={role.group === 'uniform' ? 'uniform' : 'photo'}
            src={role.image}
            alt=""
            label={role.group === 'uniform' ? 'Uniforme · referencia' : undefined}
          />
          {(role.group === 'uniform' || role.group === 'guard') && (
            <span className="role-card__badge" aria-hidden="true">
              Elegido
            </span>
          )}
        </div>
        <div className="role-card__head">
          <div>
            <span className="role-card__label">{role.label}</span>
            <h3 className="role-card__name">{role.name}</h3>
            <p className="role-card__desc">{role.short}</p>
          </div>
          {isMusicos ? (
            <span className="role-card__chevron" aria-hidden="true">
              <ChevronDownIcon />
            </span>
          ) : (
            <span className="role-card__check" aria-hidden="true" data-checked={isSelected}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5 10 17l9-10" />
              </svg>
            </span>
          )}
        </div>
      </button>

      {isMusicos && (
        <div
          id={panelId}
          ref={panelRef}
          className="role-card__panel"
          role="region"
          aria-labelledby={triggerId}
          hidden={!isExpanded}
        >
          <p className="zero-pill">Nivel necesario: ¡Cero!</p>
          <div className="music-subs" aria-label="Subcategorías de músicos">
            <p className="music-subs__label">Subdivisiones de Músicos</p>
            <div className="music-subsections">
              {MUSIC_SUBCATEGORIES.map((sub) => {
                const videos = MUSICIAN_VIDEOS.filter((v) => v.category === sub.id);
                const open = openSubs[sub.id];
                return (
                  <section key={sub.id} className="music-subsection" data-open={open}>
                    <button
                      type="button"
                      className="music-subsection__toggle"
                      aria-expanded={open}
                      aria-controls={`music-sub-${sub.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSub(sub.id);
                      }}
                    >
                      <span className="music-subsection__head">
                        <span className="music-subsection__eyebrow">Categoría</span>
                        <span className="music-subsection__name">{sub.name}</span>
                        <span className="music-subsection__desc">{sub.description}</span>
                      </span>
                      <span className="music-subsection__meta">
                        <span className="music-subsection__count">{videos.length} videos</span>
                        <span className="music-subsection__chevron" aria-hidden="true">
                          <ChevronDownIcon />
                        </span>
                      </span>
                    </button>

                    <div id={`music-sub-${sub.id}`} className="music-subsection__panel" hidden={!open}>
                      <div className="instrument-grid">
                        {videos.map((instrument) => (
                          <InstrumentVideoCard
                            key={instrument.id}
                            id={instrument.id}
                            label={instrument.label}
                            detail={instrument.detail}
                            src={instrument.src}
                            poster={instrument.poster}
                          />
                        ))}
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
            <p className="music-subs__note">Videos sin audio por defecto. Activa el sonido en el instrumento que quieras escuchar.</p>
          </div>

          <p className="role-card__state">
            {isSelected ? 'Rol guardado para tu mensaje de WhatsApp' : 'Selecciona para guardar este rol'}
          </p>
        </div>
      )}
    </article>
  );
}

export function RolesSection() {
  return (
    <section id="roles" className="section section-dark" aria-labelledby="roles-title">
      <div className="container">
        <SectionHead
          index="01"
          kicker="Elige tu lugar"
          title="Elige tu Rol"
          id="roles-title"
          intro="No hace falta saber tocar, bailar o marchar. Hay un lugar para cada forma de sumarte: elige el que más te llame y lo guardamos para escribirnos."
        />
        <div className="roles-grid">
          {ROLES.map((role) => (
            <RoleCard key={role.id} role={role} />
          ))}
        </div>
      </div>
    </section>
  );
}
